/**
 * 투기장(Arena) API
 *
 * 투기장 페이지 - 치킨 1:1 대결
 * - 경기 기록 조회
 * - 경기장 치킨 추가 (관리자)
 * - 승자 기록
 */

import { apiClient, handleError } from '../client';

export const getFilteredHistoryAPI = async (filter) => {
  try {
    const response = await apiClient.get('tbarena/getFilteredHistory', {
      params: {
        year: filter.year,
        type: filter.type,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '경기 기록을 받아오는데 실패했습니다.');
  }
};

export const addArenaChickenAPI = async (data) => {
  try {
    const response = await apiClient.post('tbarena/addArenaChicken', data);
    return response.data;
  } catch (error) {
    return handleError(error, '경기장 치킨 추가에 실패했습니다.');
  }
};

export const addArenaWinnerAPI = async (data, year, type) => {
  try {
    const response = await apiClient.post('tbarena/addArenaWinner', {
      chickenId: data.chickenId,
      year: year,
      type: type,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '경기장 승자 추가에 실패했습니다.');
  }
};
