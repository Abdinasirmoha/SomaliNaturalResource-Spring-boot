import apiClient from './apiClient';

/**
 * Project service — maps to ProjectController on /api/Projects
 *
 * ProjectDTO:        { projectID, projectName, resourceID, resource, companyName, startDate, endDate, status, description }
 * ProjectRequestDTO: { projectName, resourceID, companyName, startDate, endDate, status, description }
 */

export const getAllProjects = async () => {
  const { data } = await apiClient.get('/api/Projects');
  return data;
};

export const getProjectById = async (id) => {
  const { data } = await apiClient.get(`/api/Projects/${id}`);
  return data;
};

/**
 * Search projects by name (server-side).
 * @param {string} name - partial or full project name
 */
export const searchProjects = async (name) => {
  const { data } = await apiClient.get('/api/Projects/search', {
    params: { name },
  });
  return data;
};

/**
 * @param {Object} dto - { projectName, resourceID, companyName, startDate, endDate, status, description }
 */
export const createProject = async (dto) => {
  const { data } = await apiClient.post('/api/Projects', dto);
  return data;
};

/**
 * @param {number} id - projectID
 * @param {Object} dto - { projectName, resourceID, companyName, startDate, endDate, status, description }
 */
export const updateProject = async (id, dto) => {
  const { data } = await apiClient.put(`/api/Projects/${id}`, dto);
  return data;
};

export const deleteProject = async (id) => {
  await apiClient.delete(`/api/Projects/${id}`);
};
