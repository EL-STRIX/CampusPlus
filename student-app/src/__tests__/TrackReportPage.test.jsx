import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import TrackReportPage from '../pages/TrackReportPage';
import * as reportsApi from '../api/reports';

vi.mock('../api/reports', async () => {
  const actual = await vi.importActual('../api/reports');
  return {
    ...actual,
    trackReport: vi.fn(),
  };
});

function renderTrackPage(initialEntry = '/track') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/track" element={<TrackReportPage />} />
        <Route path="/track/:id" element={<TrackReportPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('TrackReportPage', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('normalizes pasted Ticket IDs and triggers only a single API fetch per submit', async () => {
    reportsApi.trackReport.mockResolvedValue({
      id: '550e8400-e29b-41d4-a716-446655440000',
      status: 'open',
      deviceType: 'Display Monitor',
      deviceNumber: 'BWU/MON/12',
      deviceNumberVisible: true,
      buildingName: 'Block A',
      roomName: '408',
      createdAt: '2026-12-01T10:00:00Z',
      statusHistory: [],
    });

    renderTrackPage('/track');

    const input = screen.getByLabelText('Ticket ID');
    fireEvent.change(input, {
      target: { value: '  "Ticket ID: #550e8400-e29b-41d4-a716-446655440000"  ' },
    });
    fireEvent.click(screen.getByRole('button', { name: 'Track status' }));

    await waitFor(() => {
      expect(screen.getByText('Display Monitor')).toBeInTheDocument();
    });
    expect(reportsApi.trackReport).toHaveBeenCalledTimes(1);
    expect(reportsApi.trackReport).toHaveBeenCalledWith(
      '550e8400-e29b-41d4-a716-446655440000',
      expect.objectContaining({ signal: expect.any(AbortSignal) })
    );
  });

  it('ignores stale out-of-order responses when switching tickets', async () => {
    let resolveSlow;
    const slowPromise = new Promise((resolve) => {
      resolveSlow = resolve;
    });

    reportsApi.trackReport
      .mockImplementationOnce(() => slowPromise)
      .mockResolvedValueOnce({
        id: 'ticket-fast',
        status: 'in_progress',
        deviceType: 'Fast Fresh Equipment',
        deviceNumberVisible: false,
        buildingName: 'Block B',
        roomName: '101',
        createdAt: '2026-12-02T10:00:00Z',
        statusHistory: [],
      });

    renderTrackPage('/track?id=ticket-slow');

    // Switch immediately to ticket-fast before ticket-slow resolves
    const input = screen.getByLabelText('Ticket ID');
    fireEvent.change(input, { target: { value: 'ticket-fast' } });
    fireEvent.submit(input.closest('form'));

    await waitFor(() => {
      expect(screen.getByText('Fast Fresh Equipment')).toBeInTheDocument();
    });

    // Now resolve the slow stale request
    resolveSlow({
      id: 'ticket-slow',
      status: 'open',
      deviceType: 'Stale Old Equipment',
      deviceNumberVisible: false,
      buildingName: 'Block Z',
      roomName: '999',
      createdAt: '2026-12-01T10:00:00Z',
      statusHistory: [],
    });

    await new Promise((r) => setTimeout(r, 20));
    expect(screen.getByText('Fast Fresh Equipment')).toBeInTheDocument();
    expect(screen.queryByText('Stale Old Equipment')).not.toBeInTheDocument();
  });

  it('displays the latest in_progress timestamp on reopened tickets', async () => {
    reportsApi.trackReport.mockResolvedValue({
      id: 'reopened-ticket',
      status: 'in_progress',
      deviceType: 'Oscilloscope',
      deviceNumberVisible: false,
      buildingName: 'ECE Block',
      roomName: '202',
      createdAt: '2026-12-01T08:00:00Z',
      statusHistory: [
        { id: 'h1', status: 'in_progress', changedAt: '2026-12-02T09:00:00Z', changedBy: 'tech1' },
        { id: 'h2', status: 'open', changedAt: '2026-12-03T09:00:00Z', changedBy: 'admin' },
        { id: 'h3', status: 'in_progress', changedAt: '2026-12-05T15:30:00Z', changedBy: 'tech2' },
      ],
    });

    renderTrackPage('/track?id=reopened-ticket');

    await waitFor(() => {
      expect(screen.getByText('Oscilloscope')).toBeInTheDocument();
    });

    const latestFormatted = new Date('2026-12-05T15:30:00Z').toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });
    const oldestFormatted = new Date('2026-12-02T09:00:00Z').toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      hour12: true,
    });

    const stageSubtitle = screen.getAllByText(latestFormatted);
    expect(stageSubtitle.length).toBeGreaterThanOrEqual(2);
    expect(screen.queryByText(oldestFormatted)).not.toBeInTheDocument();
  });
});
