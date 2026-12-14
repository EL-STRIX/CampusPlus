import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import AllReportsPage from '../pages/AllReportsPage';
import * as adminApi from '../api/admin';

function renderReportsPage(initialEntry = '/reports') {
  return render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <Routes>
        <Route path="/reports" element={<AllReportsPage />} />
      </Routes>
    </MemoryRouter>
  );
}

describe('AllReportsPage', () => {
  beforeEach(() => {
    vi.spyOn(adminApi, 'getDepartments').mockResolvedValue([]);
    vi.spyOn(adminApi, 'getBuildings').mockResolvedValue([]);
  });

  it('splits multi-underscore sort values on the last underscore when selecting Sort: Open first', async () => {
    const getReportsSpy = vi.spyOn(adminApi, 'getReports').mockResolvedValue({
      reports: [],
      pagination: { page: 1, limit: 15, totalPages: 1, totalReports: 0 },
    });

    renderReportsPage('/reports?sortBy=createdAt&sortOrder=desc');
    await waitFor(() => expect(getReportsSpy).toHaveBeenCalledTimes(1));

    const sortTrigger = screen.getByRole('button', { name: /Sort: Newest first/i });
    fireEvent.click(sortTrigger);
    fireEvent.click(screen.getByRole('option', { name: 'Sort: Open first' }));

    await waitFor(() => {
      expect(getReportsSpy).toHaveBeenLastCalledWith(
        expect.objectContaining({
          sortBy: 'status_workflow',
          sortOrder: 'asc',
          page: 1,
        }),
        expect.objectContaining({ signal: expect.any(AbortSignal) })
      );
    });
  });

  it('normalizes invalid non-numeric ?page= params to page 1', async () => {
    const getReportsSpy = vi.spyOn(adminApi, 'getReports').mockResolvedValue({
      reports: [],
      pagination: { page: 1, limit: 15, totalPages: 1, totalReports: 0 },
    });

    renderReportsPage('/reports?page=abc');

    await waitFor(() => {
      expect(getReportsSpy).toHaveBeenCalledWith(
        expect.objectContaining({ page: 1 }),
        expect.objectContaining({ signal: expect.any(AbortSignal) })
      );
    });
  });

  it('aborts and ignores stale earlier responses when filters change quickly', async () => {
    let resolveFirst;
    const firstPromise = new Promise((resolve) => {
      resolveFirst = resolve;
    });

    const getReportsSpy = vi
      .spyOn(adminApi, 'getReports')
      .mockImplementationOnce(() => firstPromise)
      .mockResolvedValueOnce({
        reports: [
          {
            id: 'r-resolved',
            deviceType: 'Display Monitor',
            deviceNumber: 'MON-200',
            buildingName: 'Block B',
            roomName: '202',
            reportCount: 1,
            status: 'resolved',
            createdAt: '2026-12-02T10:00:00.000Z',
          },
        ],
        pagination: { page: 1, limit: 15, totalPages: 1, totalReports: 1 },
      });

    renderReportsPage('/reports');
    await waitFor(() => expect(getReportsSpy).toHaveBeenCalledTimes(1));

    fireEvent.click(screen.getByRole('button', { name: 'Status' }));
    fireEvent.click(screen.getByRole('option', { name: 'Resolved' }));

    await waitFor(() => {
      expect(screen.getByText('Display Monitor')).toBeInTheDocument();
    });

    resolveFirst({
      reports: [
        {
          id: 'r-stale',
          deviceType: 'Old Projector',
          deviceNumber: 'PRJ-01',
          buildingName: 'Block A',
          roomName: '101',
          reportCount: 1,
          status: 'open',
          createdAt: '2026-12-01T10:00:00.000Z',
        },
      ],
      pagination: { page: 1, limit: 15, totalPages: 1, totalReports: 1 },
    });

    await waitFor(() => {
      expect(screen.queryByText('Old Projector')).not.toBeInTheDocument();
      expect(screen.getByText('Display Monitor')).toBeInTheDocument();
    });
  });
});
