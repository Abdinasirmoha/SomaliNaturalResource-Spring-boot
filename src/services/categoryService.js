import apiClient from './apiClient';

/**
 * Category service — maps to CategoryController on /api/Categories
 *
 * CategoryDTO: { categoryID, categoryName, description }
 */

export const getAllCategories = async () => {
  const { data } = await apiClient.get('/api/Categories');
  return data;
};

export const getCategoryById = async (id) => {
  const { data } = await apiClient.get(`/api/Categories/${id}`);
  return data;
};

/**
 * @param {Object} dto - { categoryName, description }
 */
export const createCategory = async (dto) => {
  const { data } = await apiClient.post('/api/Categories', dto);
  return data;
};

/**
 * @param {number} id - categoryID
 * @param {Object} dto - { categoryName, description }
 */
export const updateCategory = async (id, dto) => {
  const { data } = await apiClient.put(`/api/Categories/${id}`, dto);
  return data;
};

export const deleteCategory = async (id) => {
  await apiClient.delete(`/api/Categories/${id}`);
};
