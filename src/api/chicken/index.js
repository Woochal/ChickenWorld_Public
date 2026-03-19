/**
 * 치킨 API 모듈
 *
 * 치킨백과사전(도서관) 페이지에서 사용하는 모든 API를 export
 *
 * 사용 예시:
 * import { getChickenFilteredListAPI, addChickenCommentAPI } from '@/api/chicken';
 *
 * 또는 네임스페이스로 import:
 * import * as chickenApi from '@/api/chicken';
 * chickenApi.getChickenFilteredListAPI(filter);
 */

// 치킨 기본 API (목록, 상세, 추가, 건의)
export {
  getChickenFilteredListAPI,
  getChickenFilteredListScrollAPI,
  getChickenAPI,
  addChickenAPI,
  chickenRequestAPI,
} from './chicken.api';

// 치킨 댓글 API (댓글, 답글, 좋아요/싫어요)
export {
  // 댓글 조회
  getChickenCommentsAPI,
  getChickenCommentsScrollAPI,
  getChickenCommentsCountAPI,
  // 댓글 작성/삭제
  addChickenCommentAPI,
  chickenCommentDeleteAPI,
  // 댓글 좋아요/싫어요
  chickenCommentLikeAPI,
  chickenCommentDislikeAPI,
  // 답글 조회
  getChickenReplyCommentsScrollAPI,
  getChickenReplyCommentsCountAPI,
  // 답글 작성/삭제
  addChickenReplyCommentAPI,
  chickenReplyCommentDeleteAPI,
  // 답글 좋아요/싫어요
  chickenReplyCommentLikeAPI,
  chickenReplyCommentDislikeAPI,
} from './chickenComment.api';

// 치킨 평점 API
export { getChickenScoreByUserAPI, addChickenScoreAPI } from './chickenScore.api';
