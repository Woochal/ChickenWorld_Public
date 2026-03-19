/**
 * 치킨 등급에 따른 테마 색상 매핑
 */
const DEGREE_COLOR_MAP = {
  치킨초등생: 'degree_1',
  치킨중등생: 'degree_2',
  치킨고등생: 'degree_3',
  치킨학부생: 'degree_4',
  치킨석사: 'degree_5',
  치킨박사: 'degree_6',
  치킨명예박사: 'degree_7',
  치킨마스터: 'degree_8',
};

/**
 * 치킨 등급에 따른 색상 반환
 *
 * @param {string} degree - 치킨 등급 (예: '치킨초등생')
 * @param {Object} theme - styled-components 테마 객체
 * @returns {string} 색상 값
 */
export const degreeColor = (degree, theme) => {
  const colorKey = DEGREE_COLOR_MAP[degree];
  return colorKey ? theme.color[colorKey] : theme.color.degree_1;
};

/**
 * 치킨 등급 목록 (하위 → 상위 순서)
 */
export const DEGREE_LEVELS = Object.keys(DEGREE_COLOR_MAP);
