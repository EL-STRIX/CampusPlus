import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ReportIssuePage from '../pages/ReportIssuePage';
import * as reportsApi from '../api/reports';

vi.mock('../api/reports', async () => {
  const actual = await vi.importActual('../api/reports');
  return {
    ...actual,
    getDepartments: vi.fn(),
    submitFaultReport: vi.fn(),
  };
});

function renderReportPage() {
  return render(
    <MemoryRouter initialEntries={['/report']}>
      <Routes>
        <Route path="/report" element={<ReportIssuePage />} />
        <Route path="/confirmation" element={<div>Confirmed page</div>} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ReportIssuePage', () => {
  const originalScrollTo = window.scrollTo;

  beforeEach(() => {
    vi.clearAllMocks();
    window.scrollTo = vi.fn();
  });

  afterEach(() => {
    window.scrollTo = originalScrollTo;
  });

  it('shows validation errors on empty submission without calling API', async () => {
    reportsApi.getDepartments.mockResolvedValue([]);
    renderReportPage();

    fireEvent.click(screen.getByRole('button', { name: 'Submit fault report' }));

    expect(
      await screen.findByText('A live camera photo of the malfunctioning equipment is required.')
    ).toBeInTheDocument();
    expect(screen.getByText('Student code / Roll number is required.')).toBeInTheDocument();
    expect(reportsApi.submitFaultReport).not.toHaveBeenCalled();
  });

  it('preserves picked department streams even if slow backend departments response uses different names', async () => {
    let resolveDepts;
    reportsApi.getDepartments.mockImplementationOnce(
      () =>
        new Promise((resolve) => {
          resolveDepts = resolve;
        })
    );

    renderReportPage();

    // Pick fallback department before async response resolves
    fireEvent.click(screen.getByRole('button', { name: /Department/i }));
    fireEvent.click(screen.getByRole('option', { name: 'Civil Engineering (CE)' }));

    // Now backend responds with a renamed department list omitting 'Civil Engineering (CE)'
    resolveDepts([
      { id: 'dept-1', name: 'Renamed Dept', streams: [{ id: 's-1', name: 'Stream 1' }] },
    ]);

    await waitFor(() => {
      const streamTrigger = screen.getByRole('button', { name: /Stream \/ branch/i });
      expect(streamTrigger).not.toBeDisabled();
    });
  });

  it('guards against duplicate submissions when form is submitted twice rapidly', async () => {
    reportsApi.getDepartments.mockResolvedValue([
      {
        id: 'd1',
        name: 'CSE',
        streams: [{ id: 's1', name: 'CSE Core' }],
      },
    ]);

    let resolveSubmit;
    reportsApi.submitFaultReport.mockImplementation(
      () =>
        new Promise((resolve) => {
          resolveSubmit = resolve;
        })
    );

    const mockStop = vi.fn();
    Object.defineProperty(navigator, 'mediaDevices', {
      value: {
        getUserMedia: vi.fn().mockResolvedValue({ getTracks: () => [{ stop: mockStop }] }),
        enumerateDevices: vi.fn().mockResolvedValue([]),
      },
      configurable: true,
    });
    vi.spyOn(HTMLMediaElement.prototype, 'play').mockResolvedValue(undefined);
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({ drawImage: vi.fn() });
    vi.spyOn(HTMLCanvasElement.prototype, 'toBlob').mockImplementation((cb) =>
      cb(new Blob(['img'], { type: 'image/jpeg' }))
    );
    const createUrlSpy = vi.spyOn(URL, 'createObjectURL').mockReturnValue('blob:mock-preview-1');
    const revokeUrlSpy = vi.spyOn(URL, 'revokeObjectURL').mockImplementation(() => {});

    const { container } = renderReportPage();

    await waitFor(() => expect(reportsApi.getDepartments).toHaveBeenCalled());

    // Capture live photo
    fireEvent.click(screen.getByRole('button', { name: 'Start live camera' }));
    const video = await waitFor(() => container.querySelector('video'));
    fireEvent(video, new Event('canplay'));
    fireEvent.click(await waitFor(() => screen.getByRole('button', { name: 'Take photo' })));
    await waitFor(() => expect(screen.getByText('Photo captured')).toBeInTheDocument());

    // Fill required text fields & dropdowns
    fireEvent.change(screen.getByLabelText(/Student roll no/i), {
      target: { value: 'BWU/BCA/24/001' },
    });

    fireEvent.click(screen.getByRole('button', { name: /Department/i }));
    fireEvent.click(await screen.findByRole('option', { name: 'CSE' }));

    fireEvent.click(screen.getByRole('button', { name: /Stream \/ branch/i }));
    fireEvent.click(await screen.findByRole('option', { name: 'CSE Core' }));

    fireEvent.change(screen.getByLabelText(/Building name/i), { target: { value: 'Block A' } });
    fireEvent.change(screen.getByLabelText(/Room number/i), { target: { value: '408' } });

    fireEvent.click(screen.getByRole('button', { name: /Equipment \/ device type/i }));
    fireEvent.click(await screen.findByRole('option', { name: 'Display Monitor' }));

    fireEvent.click(screen.getByLabelText(/not visible/i));

    const form = container.querySelector('form');
    fireEvent.submit(form);
    fireEvent.submit(form);

    expect(reportsApi.submitFaultReport).toHaveBeenCalledTimes(1);

    resolveSubmit({ reportId: 'new-123', isNewReport: true, reportCount: 1 });
    await waitFor(() => expect(screen.getByText('Confirmed page')).toBeInTheDocument());
    expect(revokeUrlSpy).toHaveBeenCalledWith('blob:mock-preview-1');

    createUrlSpy.mockRestore();
    revokeUrlSpy.mockRestore();
  });
});
