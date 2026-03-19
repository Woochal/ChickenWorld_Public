/**
 * 치킨 평점 API
 *
 * 치킨백과사전 - 평점(별점) 관련
 * - 사용자의 평점 조회
 * - 평점 등록
 */

import { apiClient, handleError } from '../client';

export const getChickenScoreByUserAPI = async (chickenId) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenScoreByUser', {
      params: {
        chicken_id: chickenId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨평가여부를 받아오는데 실패했습니다.');
  }
};

export const addChickenScoreAPI = async (chickenId, score) => {
  try {
    const response = await apiClient.post('tbchicken/addChickenScore', {
      chickenId,
      score,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 평가에 실패했습니다.');
  }
};
