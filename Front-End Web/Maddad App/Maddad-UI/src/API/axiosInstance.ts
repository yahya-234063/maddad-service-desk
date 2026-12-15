import axios from 'axios';
import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { logout, setAccessToken } from '../store/authSlice';
import type { Store } from '@reduxjs/toolkit';

let store: Store;
// دالة لحقن الـ store من الخارج بعد إنشائه لتجنب Circular Dependency
export const injectStore = (_store: Store) => {
  store = _store;
};
const API_BASE = import.meta.env.VITE_API_URL || '';

export const api = axios.create({
  baseURL: `${API_BASE}/api/`,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // ✅ استثناء طلبات تسجيل الدخول وتجديد التوكن من إرفاق الـ Authorization

    if (config.url?.includes('/Auth/login') || config.url?.includes('/Auth/refresh')) {
      return config; // اترك الطلب يمر بسلام بدون توكن
    }

    if (store) {
      const state = store.getState();
      const token = state.auth.accessToken;
      if (token) {
        config.headers.set('Authorization', `Bearer ${token}`);
      }
    }
    return config;
  },
  (error) => Promise.reject(error),
);
// المتغيرات الخاصة بالـ Refresh Queue وتجديد التوكن
let isRefreshing = false;
let failedQueue: Array<{
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}> = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (token) {
      prom.resolve(token);
    } else {
      prom.reject(error);
    }
  });
  failedQueue = [];
};

// 2. Response Interceptor للتعامل مع أخطاء 401
api.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error) => {
    const originalRequest = error.config;

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
          failedQueue.push({ resolve, reject });
        })
          .then((token) => {
            originalRequest.headers.set('Authorization', `Bearer ${token}`);
            return api(originalRequest);
          })
          .catch((err) => Promise.reject(err));
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const state = store.getState();
        const refreshToken = state.auth.refreshToken;

        // 👈 1. تصحيح قراءة الاسم من الـ Redux
        const userName = state.auth.userName;

        // (اختياري لكنه مهم كحماية): لا تحاول التجديد إذا لم يكن هناك توكن أو اسم
        if (!refreshToken || !userName) {
          throw new Error('No refresh token or username available');
        }

        const response = await axios.post(`${API_BASE}/api/Auth/refresh`, {
          UserName: userName,
          RefreshToken: refreshToken,
        });
        const newAccessToken = response.data.accessToken;

        store.dispatch(setAccessToken(newAccessToken));
        processQueue(null, newAccessToken);
        isRefreshing = false;

        originalRequest.headers.set('Authorization', `Bearer ${newAccessToken}`);
        return api(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);
        isRefreshing = false;
        store.dispatch(logout());
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);
// interface LoginCredentials {
//   userName: string;
//   password: string;
// }
