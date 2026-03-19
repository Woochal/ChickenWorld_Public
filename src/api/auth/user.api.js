/**
 * 유저 프로필 API
 *
 * 로그인한 유저의 프로필/활동 정보
 * - 프로필 조회
 * - 활동 내역 조회
 * - 프로필 수정
 */

import { apiClient, handleError } from '../client';

export const getUserProfileAPI = async () => {
  try {
    const response = await apiClient.get('tbuser/getUserProfile');
    return response.data;
  } catch (error) {
    return handleError(error, '유저 데이터 조회에 실패했습니다.');
  }
};

export const getUserActivityCountAPI = async () => {
  try {
    const response = await apiClient.get('tbuser/getUserActivityCount');
    return response.data;
  } catch (error) {
    return handleError(error, '유저 활동내역 조회에 실패했습니다.');
  }
};

export const postUserDataAPI = async (data) => {
  try {
    const response = await apiClient.post('tbuser/postUserProfile', {
      nickname: data.nickname,
      age: data.age ? data.age : null,
      gender: data.gender ? data.gender : null,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '유저 데이터 수정에 실패했습니다.');
  }
};
