import apiClient from './apiClient';

/**
 * Report service — maps to ReportController on /api/Reports
 *
 * ReportDTO:        { reportID, projectID, project, generatedByID, generatedBy, reportType, reportDate, summary }
 * ReportRequestDTO: { projectID, generatedByID, reportType, reportDate, summary }
 */

export const getAllReports = async () => {
  const { data } = await apiClient.get('/api/Reports');
  return data;
};

export const getReportById = async (id) => {
  const { data } = await apiClient.get(`/api/Reports/${id}`);
  return data;
};

/**
 * Search reports by type (server-side).
 * @param {string} type - e.g. "Progress", "Financial", "Environmental"
 */
export const searchReports = async (type) => {
  const { data } = await apiClient.get('/api/Reports/search', {
    params: { type },
  });
  return data;
};

/**
 * @param {Object} dto - { projectID, generatedByID, reportType, reportDate, summary }
 */
export const createReport = async (dto) => {
  const { data } = await apiClient.post('/api/Reports', dto);
  return data;
};

/**
 * @param {number} id - reportID
 * @param {Object} dto - { projectID, generatedByID, reportType, reportDate, summary }
 */
export const updateReport = async (id, dto) => {
  const { data } = await apiClient.put(`/api/Reports/${id}`, dto);
  return data;
};

export const deleteReport = async (id) => {
  await apiClient.delete(`/api/Reports/${id}`);
};
