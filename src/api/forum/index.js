/**
 * 토론장 API 모듈
 *
 * 토론장 페이지에서 사용하는 모든 API를 export
 */

// 토론 기본 API (주제, 기록, 진영, 결과)
export {
  getDebateDataCurrentAPI,
  addWeeklyDebateAPI,
  getDebateDataHistoryScrollAPI,
  getDebateDayLogScrollAPI,
  getDebateSideDataAPI,
  getDebateResultAPI,
  getSelectedArgumentsByDebateIdAPI,
} from './forum.api';

// 주장/답글 API
export {
  // 주장 작성/삭제
  addDebateArgumentAPI,
  deleteDebateArgumentAPI,
  // 주장 좋아요/싫어요
  argumentLikeAPI,
  argumentDislikeAPI,
  // 답글 조회
  getArgumentReplyScrollAPI,
  getArgumentReplyCountAPI,
  // 답글 작성/삭제
  addDebateReplyArgumentAPI,
  deleteDebateReplyArgumentAPI,
  // 답글 좋아요/싫어요
  replyArgumentLikeAPI,
  replyArgumentDislikeAPI,
  // 반론/선택된 주장
  getCounterArgumentsAPI,
  getSelectedArgumentsAPI,
} from './forumArgument.api';

// 유저/베팅 API
export {
  getDebateUserDataAPI,
  setUserDebateSideAPI,
  addUserDebateBettingAPI,
  getDebateBettingResultAPI,
} from './forumUser.api';
