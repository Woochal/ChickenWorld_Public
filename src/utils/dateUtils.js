/**
 * 한국 시간(KST) 기준으로 현재 날짜 및 요일을 가져오는 함수
 * @returns {Object} date: YYYY-MM-DD 형식의 날짜, day: 0(일요일)~6(토요일)의 요일 숫자
 */
export const getKoreanDate = () => {
  const now = new Date();

  // 한국 시간 기준 Date 객체
  const koreanDate = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));

  // yyyy-mm-dd 포맷
  const year = koreanDate.getFullYear();
  const month = String(koreanDate.getMonth() + 1).padStart(2, '0');
  const date = String(koreanDate.getDate()).padStart(2, '0');
  const formattedDate = `${year}-${month}-${date}`;

  // 한국어 요일 (예: "월요일")
  const weekday = koreanDate.toLocaleString('ko-KR', {
    timeZone: 'Asia/Seoul',
    weekday: 'long',
  });

  return {
    date: formattedDate,
    day: weekday,
  };
};

/**
 * 현재 요일에 따른 진영 반환
 * @returns {boolean|undefined} 찬성파: true, 반대파: false, 진영 선택 안됨: undefined
 */
export const getSide = () => {
  const koreanDate = getKoreanDate();
  return ['월요일', '수요일', '금요일'].includes(koreanDate.day)
    ? true
    : ['화요일', '목요일', '토요일'].includes(koreanDate.day)
      ? false
      : undefined;
};

/**
 * 한국어 요일 이름 배열
 */
export const koreanDaysOfWeek = [
  '일요일',
  '월요일',
  '화요일',
  '수요일',
  '목요일',
  '금요일',
  '토요일',
];

/**
 * 한국어 요일 이름 배열 (짧은 버전)
 */
export const koreanDaysOfWeekShort = ['일', '월', '화', '수', '목', '금', '토'];

/**
 * 특정 날짜를 한국 시간대로 변환하는 함수
 * @param {Date|string} date - 변환할 Date 객체 또는 날짜 문자열
 * @returns {Date} 한국 시간대로 변환된 Date 객체
 */
export const convertToKoreanTime = (date) => {
  const inputDate = date instanceof Date ? date : new Date(date);
  return new Date(inputDate.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
};

/**
 * 날짜 문자열 또는 Date 객체에서 한국어 요일을 반환하는 함수
 * @param {Date|string} dateInput - Date 객체 또는 날짜 문자열
 * @returns {string} 한국어 요일명
 */
export const getKoreanDaysOfWeek = (dateInput) => {
  try {
    // 문자열이 전달된 경우 Date 객체로 변환
    const date = dateInput instanceof Date ? dateInput : new Date(dateInput);

    // 날짜가 유효한지 확인
    if (isNaN(date.getTime())) {
      console.error('유효하지 않은 날짜:', dateInput);
      return '알 수 없음';
    }

    // 한국 시간대로 변환
    const koreanTime = new Date(date.getTime() + 9 * 60 * 60 * 1000);

    // 요일 반환
    return koreanDaysOfWeek[koreanTime.getDay()];
  } catch (error) {
    console.error('요일 변환 오류:', error);
    return '알 수 없음';
  }
};

export default {
  getKoreanDate,
  koreanDaysOfWeek,
  koreanDaysOfWeekShort,
  convertToKoreanTime,
  getKoreanDaysOfWeek,
};
