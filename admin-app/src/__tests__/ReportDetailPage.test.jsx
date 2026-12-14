import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import ReportDetailPage from '../pages/ReportDetailPage';
import * as adminApi from '../api/admin';

function renderDetail(id = 'rep-1') {
  return render(
    <MemoryRouter initialEntries={[`/reports/${id}`]}>
      <Routes>
        <Route path="/reports/:id" element={<ReportDetailPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('ReportDetailPage', () => {
  it('renders an alert banner when updating report status fails', async () => {
    vi.spyOn(adminApi, 'getReportById').mockResolvedValue({
      id: 'rep-1',
      deviceType: 'Projector',
      deviceNumber: 'PRJ-10',
      buildingName: 'Academic Block',
      roomName: '305',
      status: 'open',
      reportCount: 1,
      createdAt: '2026-12-01T08:00:00.000Z',
      photoUrl: '/uploads/p.jpg',
      reporters: [],
      statusHistory: [],
    });
    vi.spyOn(adminApi, 'updateReportStatus').mockRejectedValue(
      new Error('Server rejected status transition')
    );

    renderDetail('rep-1');
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'Projector' })).toBeInTheDocument()
    );

    fireEvent.click(screen.getByRole('button', { name: 'Update status' }));
    fireEvent.click(screen.getByRole('option', { name: 'In progress — Under repair' }));
    fireEvent.click(screen.getByRole('button', { name: 'Save status' }));

    const alert = await waitFor(() => screen.getByRole('alert'));
    expect(alert).toHaveTextContent('Server rejected status transition');
  });

  it('uses the latest chronological in_progress and resolved timestamps on reopened tickets', async () => {
    const oldInProgress = '2026-12-01T09:00:00.000Z';
    const latestInProgress = '2026-12-05T14:30:00.000Z';
    const expectedLatestText = new Date(latestInProgress).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
    const oldText = new Date(oldInProgress).toLocaleDateString(undefined, {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });

    vi.spyOn(adminApi, 'getReportById').mockResolvedValue({
      id: 'rep-reopened',
      deviceType: 'CPU Workstation',
      deviceNumber: 'CPU-12',
      buildingName: 'Block C',
      roomName: '401',
      status: 'in_progress',
      reportCount: 2,
      createdAt: '2026-12-01T08:00:00.000Z',
      photoUrl: '',
      reporters: [],
      statusHistory: [
        { id: 'h1', status: 'in_progress', changedAt: oldInProgress, changedBy: 'admin' },
        { id: 'h2', status: 'resolved', changedAt: '2026-12-02T10:00:00.000Z', changedBy: 'admin' },
        { id: 'h3', status: 'open', changedAt: '2026-12-04T09:00:00.000Z', changedBy: 'admin' },
        { id: 'h4', status: 'in_progress', changedAt: latestInProgress, changedBy: 'admin' },
      ],
    });

    renderDetail('rep-reopened');
    await waitFor(() =>
      expect(screen.getByRole('heading', { name: 'CPU Workstation' })).toBeInTheDocument()
    );

    const stageMatches = screen.getAllByText(expectedLatestText);
    expect(stageMatches.length).toBeGreaterThan(0);
    // Stepper shows latest time rather than the earlier first-round time
    const stepperHeader = screen.getByText('Stage 2 / 3').closest('div').parentElement;
    expect(stepperHeader).toHaveTextContent(expectedLatestText);
    expect(stepperHeader).not.toHaveTextContent(oldText);
  });
});
