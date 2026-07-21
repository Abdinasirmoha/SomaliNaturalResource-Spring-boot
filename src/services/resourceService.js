import apiClient from './apiClient';

/**
 * Resource service — maps to ResourceController on /api/Resources
 *
 * ResourceDTO:        { resourceID, resourceName, categoryID, category, location, quantity, unit, status }
 * ResourceRequestDTO: { resourceName, categoryID, location, quantity, unit, status }
 */

export const getAllResources = async () => {
  const { data } = await apiClient.get('/api/Resources');
  return data;
};

export const getResourceById = async (id) => {
  const { data } = await apiClient.get(`/api/Resources/${id}`);
  return data;
};

/**
 * Search resources by name (server-side).
 * @param {string} name - partial or full resource name
 */
export const searchResources = async (name) => {
  const { data } = await apiClient.get('/api/Resources/search', {
    params: { name },
  });
  return data;
};

/**
 * @param {Object} dto - { resourceName, categoryID, location, quantity, unit, status }
 */
export const createResource = async (dto) => {
  const { data } = await apiClient.post('/api/Resources', dto);
  return data;
};

/**
 * @param {number} id - resourceID
 * @param {Object} dto - { resourceName, categoryID, location, quantity, unit, status }
 */
export const updateResource = async (id, dto) => {
  const { data } = await apiClient.put(`/api/Resources/${id}`, dto);
  return data;
};

export const deleteResource = async (id) => {
  await apiClient.delete(`/api/Resources/${id}`);
};
