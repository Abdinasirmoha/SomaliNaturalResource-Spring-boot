import axios from 'axios';

/**
 * Shared Axios instance for all Spring Boot API calls.
 * The Vite proxy forwards /api/* → http://localhost:8080
 * so we don't need to hardcode the host here.
 */
const apiClient = axios.create({
  baseURL: '',
  headers: {
    'Content-Type': 'application/json',
  },
});

// ── Request interceptor ────────────────────────────────────────────────────
// Automatically attach the JWT token from localStorage to every request.
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('snrms_token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor ───────────────────────────────────────────────────
// On 401 Unauthorized, clear the local session and redirect to /login.
apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('snrms_token');
      localStorage.removeItem('snrms_user');
      // Only redirect if not already on the login page
      if (!window.location.pathname.includes('/login')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export default apiClient;
