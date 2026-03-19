/**
 * 치킨 기본 API
 *
 * 치킨백과사전(도서관) 페이지 - 치킨 CRUD
 * - 치킨 목록 조회 (필터링, 무한스크롤)
 * - 치킨 상세 조회
 * - 치킨 추가 (관리자)
 * - 치킨 건의
 */

import { apiClient, handleError } from '../client';

export const getChickenFilteredListAPI = async (filter) => {
  try {
    const response = await apiClient.get('tbchicken/getAllChicken', {
      params: {
        chickenname: filter.chickenname,
        sortType: filter.sortType,
        type: filter.type,
        brand: filter.brand,
        spiciness: filter.spiciness,
        price: filter.price,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨을 받아오는데 실패했습니다.');
  }
};

export const getChickenFilteredListScrollAPI = async (filter, pageParam, pageSize) => {
  try {
    const response = await apiClient.get('tbchicken/getAllChickenScroll', {
      params: {
        chickenname: filter.chickenname,
        sortType: filter.sortType,
        type: filter.type,
        brand: filter.brand,
        spiciness: filter.spiciness,
        price: filter.price,
        page: pageParam,
        pageSize: pageSize,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨을 받아오는데 실패했습니다.');
  }
};

export const getChickenAPI = async (chickenId) => {
  try {
    const response = await apiClient.get('tbchicken/getChicken', {
      params: {
        chicken_id: chickenId,
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨을 받아오는데 실패했습니다.');
  }
};

export const addChickenAPI = async (formData) => {
  try {
    const response = await apiClient.post('tbchicken/addChicken', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 추가에 실패했습니다.');
  }
};

export const chickenRequestAPI = async (chickenname, brand) => {
  try {
    const response = await apiClient.post('tbchicken/chickenRequest', {
      chickenname,
      brand,
    });
    return response.data;
  } catch (error) {
    return handleError(error, '치킨 건의에 실패했습니다.');
  }
};
