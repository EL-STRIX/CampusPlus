import apiClient from './client';

/**
 * Fetches list of departments with nested streams.
 */
export async function getDepartments() {
  const res = await apiClient.get('/departments');
  return res.data;
}

/**
 * Submits a new fault report with multipart photo upload.
 * @param {FormData} formData
 */
export async function submitFaultReport(formData) {
  const res = await apiClient.post('/reports', formData, {
    timeout: 60000,
    headers: {
      'Content-Type': 'multipart/form-data',
    },
  });
  return res.data;
}

/**
 * Tracks the live status of a submitted report by Ticket ID.
 * @param {string} reportId
 */
export async function trackReport(reportId, config = {}) {
  const cleanId = String(reportId || '').trim();
  const res = await apiClient.get(`/reports/track/${encodeURIComponent(cleanId)}`, config);
  return res.data;
}

