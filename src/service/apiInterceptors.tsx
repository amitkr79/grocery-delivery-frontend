import axios from "axios";
import { BASE_URL } from "./config";
import { refresh_token } from "./authService";
import { tokenStorage } from "@state/storage";
import { navigate } from "@utils/NavigationUtils";

export const appAxios = axios.create({
  baseURL: BASE_URL,
  timeout: 10000, // Add timeout
});

let isRefreshing = false;
let failedRequests: any[] = [];

appAxios.interceptors.request.use(
  (config) => {
    const accessToken = tokenStorage.getString("accessToken");
    if (accessToken) {
      config.headers.Authorization = `Bearer ${accessToken}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

appAxios.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;
    
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          failedRequests.push(() => resolve(appAxios(originalRequest)));
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const newAccessToken = await refresh_token();
        if (newAccessToken) {
          originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;
          
          // Retry all failed requests
          failedRequests.forEach((cb) => cb());
          failedRequests = [];
          
          return appAxios(originalRequest);
        }
      } catch (refreshError) {
        // Clear tokens and redirect to login
        tokenStorage.clearAll();
        navigate('CustomerLogin');
        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);