import axios, { AxiosError } from 'axios'
import type { InternalAxiosRequestConfig } from "axios";
const api = axios.create({
    baseURL: 'http://localhost:3000/api',
    withCredentials: true,
})


let isRefreshing = false;

interface FailedRequest 
{
  resolve: ()=> void;
  reject: (error: unknown)=> void;
}



interface RetryAxiosRequestConfig extends InternalAxiosRequestConfig {
  _retry?: boolean;
}
let failedQueue:  FailedRequest[] = [];

// Process queued requests after refresh
const processQueue = (error: unknown) => {
    failedQueue.forEach(prom => {
        if (error) {
            prom.reject(error);
        } else {
            prom.resolve();
        }
    });
    failedQueue = [];
};

api.interceptors.response.use(
  (response) => response,

  async (error: AxiosError) => {
    const originalRequest = error.config as RetryAxiosRequestConfig | undefined;

    if (!originalRequest) {
      return Promise.reject(error);
    }

    // ✅ Check both relative and absolute URL to avoid intercepting the refresh call itself
    const isRefreshCall =
      originalRequest.url?.includes("/users/refresh") ||
      originalRequest.url?.includes("/refresh");

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !isRefreshCall
    ) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
            failedQueue.push({ resolve, reject });
        })
          .then(() => {
            // ✅ Build a fresh request so the new cookie is sent
            return api({
              ...originalRequest,
              withCredentials: true,
            });
          })
          .catch(err => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        // ✅ Call refresh using plain axios (not the api instance) to avoid interceptor loop
        await axios.post(
          "http://localhost:3000/api/users/refresh",
          {},
          { withCredentials: true }
        );

        processQueue(null);

        // ✅ Retry original request fresh so new cookie is picked up
        return api({
          ...originalRequest,
          withCredentials: true,
        });

      } catch (refreshError) {
        processQueue(refreshError);
        // ✅ Do NOT use window.location.href here!
        // That causes a full page reload → AuthProvider remounts → getProfile fires again → infinite loop
        // Instead, just reject and let AuthProvider's catch block set user=null,
        // which causes ProtectedRoutes to redirect to /login without a reload
        return Promise.reject(refreshError);

      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default api