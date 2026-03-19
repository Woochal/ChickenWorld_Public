/**
 * API 모듈 통합 (Barrel 패턴)
 *
 * 모든 API를 도메인별로 export
 *
 * 사용법:
 * import { loginAPI, getChickenAPI } from '@/api';
 * 또는
 * import { loginAPI } from '@/api/auth';
 * import { getChickenAPI } from '@/api/chicken';
 */

// HTTP 클라이언트 (직접 사용 시)
export { apiClient, handleError } from './client';

// 도메인별 API
export * from './auth';
export * from './chicken';
export * from './arena';
export * from './forum';
