import apiClient from './apiClient';

/**
 * User service — maps to UserController on /api/Users
 *
 * UserDTO:        { userID, fullName, username, email, role, isActive }
 * UserRequestDTO: { fullName, username, email, passwordHash, role, isActive }
 *
 * Note: login / register / logout / getProfile are in authService.js,
 * NOT here — they live on separate sub-paths (/login, /register, etc.)
 * and do not require the same CRUD semantics.
 */

export const getAllUsers = async () => {
  const { data } = await apiClient.get('/api/Users');
  return data;
};

export const getUserById = async (id) => {
  const { data } = await apiClient.get(`/api/Users/${id}`);
  return data;
};

/**
 * @param {Object} dto - { fullName, username, email, passwordHash, role, isActive }
 */
export const createUser = async (dto) => {
  const { data } = await apiClient.post('/api/Users', dto);
  return data;
};

/**
 * @param {number} id - userID
 * @param {Object} dto - { fullName, username, email, passwordHash, role, isActive }
 *   Send passwordHash as empty string to keep the existing password unchanged.
 */
export const updateUser = async (id, dto) => {
  const { data } = await apiClient.put(`/api/Users/${id}`, dto);
  return data;
};

export const deleteUser = async (id) => {
  await apiClient.delete(`/api/Users/${id}`);
};
