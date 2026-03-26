import axios from 'axios';
import { API_ENDPOINTS } from '@/constants/endpoints';
import { useAuthStore } from '@/store/useAuthStore';

const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:8000/api',
  withCredentials: true, // Giữ nguyên để gửi Cookie
  headers: { 'Content-Type': 'application/json' },
});

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 && 
      !originalRequest._retry &&
      !originalRequest.url.includes(API_ENDPOINTS.AUTH.REFRESH_TOKEN) &&
      !originalRequest.url.includes(API_ENDPOINTS.AUTH.SIGN_IN)
    ) {
      originalRequest._retry = true;

      try {
        // Dùng axios gốc để gọi refresh, Backend sẽ tự lấy refreshToken từ Cookie
        await axios.post(
          `${apiClient.defaults.baseURL}${API_ENDPOINTS.AUTH.REFRESH_TOKEN}`,
          {},
          { withCredentials: true }
        );

        return apiClient(originalRequest);
      } catch (refreshError) {
        // Nếu refresh fail, xóa store và về login
        useAuthStore.getState().logout();
        return Promise.reject(refreshError);
      }
    }
    return Promise.reject(error);
  }
);

// Request Interceptor: BỎ GỬI HEADER THỦ CÔNG
// Vì Backend  đọc từ req.cookies.Authorization rồi.
apiClient.interceptors.request.use((config) => config);

export default apiClient;