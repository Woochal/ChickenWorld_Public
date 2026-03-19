/**
 * 토론 유저/베팅 API
 *
 * 토론장 - 유저 정보/베팅
 * - 유저 토론 참여 정보 조회
 * - 진영 설정
 * - 베팅 등록/결과 조회
 */

import { apiClient, handleError } from '../client';

export const getDebateUserDataAPI = async () => {
  try {
    const response = await apiClient.get('tbforum/getDebateUserData');
    return response.data;
  } catch (error) {
    return handleError(error, '주간토론 유저정보를 받아오는데 실패했습니다.');
  }
};

export const setUserDebateSideAPI = async (side) => {
  try {
    const response = await apiClient.post('tbforum/setUserDebateSide', side);
    return response.data;
  } catch (error) {
    return handleError(error, '주간토론 진영 설정에 실패했습니다.');
  }
};

export const addUserDebateBettingAPI = async (data) => {
  try {
    const response = await apiClient.post('tbforum/addUserDebateBetting', data);
    return response.data;
  } catch (error) {
    return handleError(error, '주간토론 베팅에 실패했습니다.');
  }
};

export const getDebateBettingResultAPI = async (debateId) => {
  try {
    const response = await apiClient.get('tbforum/getDebateBettingResult', {
      params: { debateId },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토론 베팅 결과를 받아오는데 실패했습니다.');
  }
};
