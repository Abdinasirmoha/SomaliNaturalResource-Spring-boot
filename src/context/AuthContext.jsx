import React, { createContext, useState, useContext, useEffect } from 'react';
import { login as apiLogin, logout as apiLogout, getProfile } from '../services/authService';

const AuthContext = createContext(null);

const TOKEN_KEY = 'snrms_token';
const USER_KEY  = 'snrms_user';

export const AuthProvider = ({ children }) => {
  // Restore user from localStorage on first load so page refreshes keep the session.
  const [user, setUser] = useState(() => {
    try {
      const stored = localStorage.getItem(USER_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // On mount, verify the stored token is still valid by fetching the profile.
  // If the token is expired / revoked, the 401 interceptor in apiClient.js will
  // clear localStorage and redirect to /login automatically.
  useEffect(() => {
    const token = localStorage.getItem(TOKEN_KEY);
    if (token && !user) {
      getProfile()
        .then((profile) => {
          setUser(profile);
          localStorage.setItem(USER_KEY, JSON.stringify(profile));
        })
        .catch(() => {
          // Token is invalid — clear everything.
          localStorage.removeItem(TOKEN_KEY);
          localStorage.removeItem(USER_KEY);
          setUser(null);
        });
    }
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  /**
   * Log in with an email or username + password.
   * Persists the JWT token and user object to localStorage.
   */
  const login = async (identifier, password) => {
    setLoading(true);
    try {
      // Backend LoginResponseDTO: { userID, fullName, username, role, token }
      const response = await apiLogin(identifier, password);

      // Persist JWT so the Axios interceptor can attach it to every request.
      if (response.token) {
        localStorage.setItem(TOKEN_KEY, response.token);
      }

      // Store a clean user object (no token in the context value).
      const userObj = {
        userID:   response.userID,
        fullName: response.fullName,
        username: response.username,
        role:     response.role,
      };

      localStorage.setItem(USER_KEY, JSON.stringify(userObj));
      setUser(userObj);

      return { success: true };
    } catch (error) {
      console.error('Login error', error);

      let errorMessage = 'Invalid username or password.';

      if (error.code === 'ERR_NETWORK') {
        errorMessage =
          'Cannot connect to server. Please make sure the Spring Boot backend is running on port 8080.';
      } else if (error.response?.data) {
        errorMessage =
          error.response.data.message ||
          error.response.data.title ||
          'Invalid credentials.';
      }

      return { success: false, message: errorMessage };
    } finally {
      setLoading(false);
    }
  };

  /**
   * Log out: notify the server (best-effort) then clear all local state.
   */
  const logout = async () => {
    await apiLogout(); // fire-and-forget; always clears locally
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  const value = {
    user,
    isAuthenticated: !!user,
    login,
    logout,
    loading,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
