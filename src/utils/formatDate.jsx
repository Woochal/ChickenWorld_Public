/**
 * 상대적 시간 포맷 함수
 * 
 * @param {string|Date} dateString - 날짜 문자열 또는 Date 객체
 * @returns {string} "X초/분/시간 전" 또는 "YYYY-MM-DD"
 */
const formatDate = (dateString) => {
  const now = new Date();
  const createdAt = new Date(dateString);
  
  // 유효하지 않은 날짜 처리
  if (isNaN(createdAt.getTime())) {
    console.error('유효하지 않은 날짜:', dateString);
    return '알 수 없음';
  }

  const diffSeconds = Math.floor((now - createdAt) / 1000);
  const diffMinutes = Math.floor(diffSeconds / 60);
  const diffHours = Math.floor(diffMinutes / 60);

  if (diffSeconds < 60) {
    return `${diffSeconds}초 전`;
  } else if (diffMinutes < 60) {
    return `${diffMinutes}분 전`;
  } else if (diffHours < 24) {
    return `${diffHours}시간 전`;
  } else {
    return createdAt.toISOString().split('T')[0];
  }
};

export default formatDate;
