/**
 * HTTP 클라이언트 설정
 *
 * 모든 API 요청에서 사용되는 axios 인스턴스
 * - 기본 URL 및 헤더 설정
 * - 요청 인터셉터: 인증 토큰 자동 추가
 * - 응답 인터셉터: 토큰 갱신 및 401 처리
 */

import axios from 'axios';

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_DEV_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use(
  (config) => {
    const accessToken = localStorage.getItem('accessToken');
    const refreshToken = localStorage.getItem('refreshToken');

    if (accessToken) {
      config.headers.Authorization = accessToken;
    }
    if (refreshToken) {
      config.headers.RefreshToken = refreshToken;
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

apiClient.interceptors.response.use(
  (response) => {
    const newAccessToken = response.headers['authorization'];
    if (newAccessToken) {
      localStorage.setItem('accessToken', newAccessToken);
    }
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      const url = error.config?.url || '';
      if (!url.includes('login') && !url.includes('logout')) {
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

export const handleError = (error, message = '요청 처리에 실패했습니다.') => {
  console.error('API Error:', error);

  if (error.response) {
    const status = error.response.status;
    const serverMessage = error.response.data?.message || error.response.statusText;
    console.error(`${message} (${status}: ${serverMessage})`);
  } else if (error.request) {
    console.error(`${message} (서버에 연결할 수 없습니다.)`);
  } else {
    console.error(message);
  }
};
