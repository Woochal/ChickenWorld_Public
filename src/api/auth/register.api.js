/**
 * 회원가입 API
 *
 * 회원가입 및 이메일 인증
 * - 인증 이메일 발송
 * - 이메일 인증 확인
 * - 회원가입 완료
 */

import { apiClient, handleError } from '../client';

export const sendEmailAPI = async (username) => {
  try {
    const response = await apiClient.post('tbuser/email', { username });
    return response.data;
  } catch (error) {
    return handleError(error, '이메일 전송에 실패했습니다.');
  }
};

export const confirmEmailAPI = async (data) => {
  try {
    const response = await apiClient.post('tbuser/email_confirm', {
      username: data.username,
      number: data.number,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '이메일 인증에 실패했습니다.');
  }
};

export const signUpAPI = async (data) => {
  try {
    const response = await apiClient.post('tbuser/signup', {
      username: data.username,
      password: data.pw,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '회원가입에 실패했습니다.');
  }
};
