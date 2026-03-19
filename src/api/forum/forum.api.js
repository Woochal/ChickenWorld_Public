/**
 * 토론장 기본 API
 *
 * 토론장 페이지 - 토론 주제/기록/결과
 * - 이번주 토론 조회
 * - 토론 주제 추가 (관리자)
 * - 토론 기록 조회
 * - 진영 정보 조회
 * - 토론 결과 조회
 */

import { apiClient, handleError } from '../client';

export const getDebateDataCurrentAPI = async () => {
  try {
    const response = await apiClient.get('tbforum/getDebateDataCurrent');
    return response.data;
  } catch (error) {
    return handleError(error, '이번주 토론 기록을 받아오는데 실패했습니다.');
  }
};

export const addWeeklyDebateAPI = async (data) => {
  try {
    const response = await apiClient.post('tbforum/addWeeklyDebate', data);
    return response.data;
  } catch (error) {
    return handleError(error, '토론 주제 추가에 실패했습니다.');
  }
};

export const getDebateDataHistoryScrollAPI = async (page, pageSize) => {
  try {
    const response = await apiClient.get('tbforum/getDebateDataHistoryScroll', {
      params: {
        page: page,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토론 전체 기록을 받아오는데 실패했습니다.');
  }
};

export const getDebateDayLogScrollAPI = async (filter, page, pageSize) => {
  try {
    const response = await apiClient.get('tbforum/getDebateDayLogScroll', {
      params: {
        date: filter.date,
        sort: filter.sort,
        page: page,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토론 전체 기록을 받아오는데 실패했습니다.');
  }
};

export const getDebateSideDataAPI = async (side) => {
  try {
    const response = await apiClient.get('tbforum/getDebateSideData', {
      params: { side },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '주간토론 진영 정보를 받아오는데 실패했습니다.');
  }
};

export const getDebateResultAPI = async (debateId) => {
  try {
    const response = await apiClient.get('tbforum/getDebateResult', {
      params: {
        debateId: debateId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토론 결과를 받아오는데 실패했습니다.');
  }
};

export const getSelectedArgumentsByDebateIdAPI = async (debateId) => {
  try {
    const response = await apiClient.get('tbforum/getSelectedArgumentsByDebateId', {
      params: {
        debateId: debateId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '토론 로그를 받아오는데 실패했습니다.');
  }
};
