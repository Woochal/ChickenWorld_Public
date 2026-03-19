/**
 * 인증 API
 *
 * 로그인/로그아웃/토큰
 * - 로그인 (JWT 토큰 발급)
 * - 로그아웃 (토큰 제거)
 * - 토큰 갱신
 */

import { apiClient, handleError } from '../client';

export const loginAPI = async (data) => {
  try {
    const response = await apiClient.post('login', {
      username: data.username,
      password: data.pw,
    });

    if (response.status === 200) {
      const accessToken = response.headers.authorization;
      const refreshToken = response.headers.refreshtoken;
      const role = response.headers.userrole;

      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);

      return { role };
    } else {
      return 0;
    }
  } catch (error) {
    handleError(error, '로그인에 실패했습니다.');
    return 0;
  }
};

export const logoutAPI = async () => {
  try {
    const response = await apiClient.post('tbuser/logout');

    if (response.status === 200) {
      localStorage.removeItem('accessToken');
      localStorage.removeItem('refreshToken');
      return 1;
    } else {
      return 0;
    }
  } catch (error) {
    return handleError(error, '로그아웃에 실패했습니다.');
  }
};

export const accessTokenAPI = async (data) => {
  try {
    const response = await apiClient.post('tbuser/accessToken', {
      username: data.username,
      password: data.pw,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토큰 전송에 실패했습니다.');
  }
};
