import apiClient from './apiClient';

/**
 * Auth service — maps to AuthController on /api/Users
 *
 * Backend LoginDTO accepts: { username, email, password }
 * Backend LoginResponseDTO returns: { userID, fullName, username, role, token }
 */

/**
 * Login with email/username + password.
 * Sends both `username` and `email` set to the same value so the backend
 * can look up by whichever field it finds first.
 */
export const login = async (identifier, password) => {
  const { data } = await apiClient.post('/api/Users/login', {
    username: identifier,
    email: identifier,
    password,
  });
  return data; // { userID, fullName, username, role, token }
};

/**
 * Register a new user account.
 * @param {Object} dto - { fullName, username, email, passwordHash, role }
 */
export const register = async (dto) => {
  const { data } = await apiClient.post('/api/Users/register', dto);
  return data;
};

/**
 * Notify the server of logout (stateless JWT — server does nothing,
 * but we call it so the backend has a hook for future token blacklisting).
 */
export const logout = async () => {
  try {
    await apiClient.post('/api/Users/logout');
  } catch {
    // Ignore errors — we always clear the local session regardless.
  }
};

/**
 * Fetch the profile of the currently authenticated user.
 * Requires a valid JWT in localStorage.
 */
export const getProfile = async () => {
  const { data } = await apiClient.get('/api/Users/profile');
  return data;
};
