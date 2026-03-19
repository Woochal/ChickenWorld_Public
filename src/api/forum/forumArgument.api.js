/**
 * 토론 주장/답글 API
 *
 * 토론장 - 주장/답글/좋아요/싫어요
 * - 주장 작성/삭제
 * - 주장 좋아요/싫어요
 * - 답글 조회/작성/삭제
 * - 답글 좋아요/싫어요
 * - 반론/선택된 주장 조회
 */

import { apiClient, handleError } from '../client';

export const addDebateArgumentAPI = async (data) => {
  try {
    const response = await apiClient.post('tbforum/addDebateArgument', data);
    return response.data;
  } catch (error) {
    return handleError(error, '토론 주장 추가에 실패했습니다.');
  }
};

export const deleteDebateArgumentAPI = async (argumentId) => {
  try {
    const response = await apiClient.delete('tbforum/deleteDebateArgument', {
      data: { argumentId },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '주장 삭제에 실패했습니다.');
  }
};

export const argumentLikeAPI = async (argumentId) => {
  try {
    const response = await apiClient.post('tbforum/argumentLike', argumentId);
    return response.data;
  } catch (error) {
    return handleError(error, '주장 좋아요 처리에 실패했습니다.');
  }
};

export const argumentDislikeAPI = async (argumentId) => {
  try {
    const response = await apiClient.post('tbforum/argumentDislike', argumentId);
    return response.data;
  } catch (error) {
    return handleError(error, '주장 싫어요 처리에 실패했습니다.');
  }
};

export const getArgumentReplyScrollAPI = async (argumentId, page, pageSize) => {
  try {
    const response = await apiClient.get('tbforum/getArgumentReplyScroll', {
      params: {
        argumentId: argumentId,
        page: page,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '주장 답글 목록을 받아오는데 실패했습니다.');
  }
};

export const getArgumentReplyCountAPI = async (argumentId) => {
  try {
    const response = await apiClient.get('tbforum/getArgumentReplyCount', {
      params: {
        argumentId: argumentId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '주장 답글 개수를 받아오는데 실패했습니다.');
  }
};

export const addDebateReplyArgumentAPI = async (data) => {
  try {
    const response = await apiClient.post('tbforum/addDebateReplyArgument', data);
    return response.data;
  } catch (error) {
    return handleError(error, '토론 주장 답글 추가에 실패했습니다.');
  }
};

export const deleteDebateReplyArgumentAPI = async (argumentId) => {
  try {
    const response = await apiClient.delete('tbforum/deleteDebateReplyArgument', {
      data: { argumentId },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '주장 답글 삭제에 실패했습니다.');
  }
};

export const replyArgumentLikeAPI = async (argumentId) => {
  try {
    const response = await apiClient.post('tbforum/replyArgumentLike', argumentId);
    return response.data;
  } catch (error) {
    return handleError(error, '주장 답글 좋아요 처리에 실패했습니다.');
  }
};

export const replyArgumentDislikeAPI = async (argumentId) => {
  try {
    const response = await apiClient.post('tbforum/replyArgumentDislike', argumentId);
    return response.data;
  } catch (error) {
    return handleError(error, '주장 답글 싫어요 처리에 실패했습니다.');
  }
};

export const getCounterArgumentsAPI = async () => {
  try {
    const response = await apiClient.get('tbforum/getCounterArguments');
    return response.data;
  } catch (error) {
    return handleError(error, '반론 목록을 받아오는데 실패했습니다.');
  }
};

export const getSelectedArgumentsAPI = async () => {
  try {
    const response = await apiClient.get('tbforum/getSelectedArguments');
    return response.data;
  } catch (error) {
    return handleError(error, '선택된 주장을 받아오는데 실패했습니다.');
  }
};
