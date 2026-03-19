/**
 * 치킨 댓글 API
 *
 * 치킨백과사전 - 댓글/답글 관련
 * - 댓글 조회/작성/삭제
 * - 댓글 좋아요/싫어요
 * - 답글 조회/작성/삭제
 * - 답글 좋아요/싫어요
 */

import { apiClient, handleError } from '../client';

export const getChickenCommentsAPI = async (chickenId, filter) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenComments', {
      params: {
        chicken_id: chickenId,
        sortType: filter,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글을 받아오는데 실패했습니다.');
  }
};

export const getChickenCommentsScrollAPI = async (chickenId, filter, pageParam, pageSize) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenCommentsScroll', {
      params: {
        chicken_id: chickenId,
        sortType: filter,
        page: pageParam,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글을 받아오는데 실패했습니다.');
  }
};

export const getChickenCommentsCountAPI = async (chickenId) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenCommentsCount', {
      params: {
        chicken_id: chickenId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글 개수를 받아오는데 실패했습니다.');
  }
};

export const addChickenCommentAPI = async (commentData) => {
  try {
    const response = await apiClient.post('tbchicken/addChickenComment', commentData);
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글 추가에 실패했습니다.');
  }
};

export const chickenCommentDeleteAPI = async (commentId) => {
  try {
    const response = await apiClient.delete('tbchicken/chickenCommentDelete', {
      data: { commentId },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글 삭제에 실패했습니다.');
  }
};

export const chickenCommentLikeAPI = async (commentId) => {
  try {
    const response = await apiClient.post('tbchicken/chickenCommentLike', { commentId });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글 좋아요 처리에 실패했습니다.');
  }
};

export const chickenCommentDislikeAPI = async (commentId) => {
  try {
    const response = await apiClient.post('tbchicken/chickenCommentDislike', { commentId });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 댓글 싫어요 처리에 실패했습니다.');
  }
};

export const getChickenReplyCommentsScrollAPI = async (commentId, pageParam, pageSize) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenReplyCommentsScroll', {
      params: {
        comment_id: commentId,
        page: pageParam,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 댓글을 받아오는데 실패했습니다.');
  }
};

export const getChickenReplyCommentsCountAPI = async (commentId) => {
  try {
    const response = await apiClient.get('tbchicken/getChickenReplyCommentsCount', {
      params: {
        comment_id: commentId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 댓글 개수를 받아오는데 실패했습니다.');
  }
};

export const addChickenReplyCommentAPI = async (commentData) => {
  try {
    const response = await apiClient.post('tbchicken/addChickenReplyComment', commentData);
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 댓글 추가에 실패했습니다.');
  }
};

export const chickenReplyCommentDeleteAPI = async (commentId) => {
  try {
    const response = await apiClient.delete('tbchicken/chickenReplyCommentDelete', {
      data: { commentId },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 삭제에 실패했습니다.');
  }
};

export const chickenReplyCommentLikeAPI = async (replyId) => {
  try {
    const response = await apiClient.post('tbchicken/chickenReplyCommentLike', {
      commentId: replyId,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 좋아요 처리에 실패했습니다.');
  }
};

export const chickenReplyCommentDislikeAPI = async (replyId) => {
  try {
    const response = await apiClient.post('tbchicken/chickenReplyCommentDislike', {
      commentId: replyId,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 답글 싫어요 처리에 실패했습니다.');
  }
};
