/**
 * 랜딩 페이지 섹션 3 (Function) 애니메이션
 *
 * 담당 요소:
 * - 기능 카드 4개 (Book, Colosseum, Market, Agora)
 * - 기능 설명 텍스트
 * - 다이아몬드 필드 배경
 * - 섹션 2 → 3, 3 → 4 전환
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import SplitType from 'split-type';
import { ANIMATION_PREFIXES, EASINGS, killScrollTriggersByPrefix } from './animationUtils';

// ============================================================
// 상수 정의
// ============================================================

const SELECTORS = {
  SECTION: '#section3',
  BACKGROUND_BLOCK: '#BackgroundBlock',
  FEATURE_TEXT: '#LandingFunctionFeatureText',
  DIAMOND_FIELD: '#LandingFunctionDiamondField',
  DESCRIPTION_TEXT: '#FunctionDescriptionText',
  TRIGGER_BLOCK_2: '#triggerBlock2',
  TRIGGER_BLOCK_3: '#triggerBlock3',
};

/**
 * 기능 카드 설정
 *
 * @description
 * 각 카드의 진입/퇴장 위치와 타이밍을 정의
 * 카드들이 stagger 효과로 순차 등장
 */
const CARD_CONFIGS = [
  { selector: '#LandingFunctionCardBook', entryY: 0, entryDelay: 0.2 },
  { selector: '#LandingFunctionCardColosseum', entryY: 100, entryDelay: 0.4 },
  { selector: '#LandingFunctionCardMarket', entryY: 50, entryDelay: 0.6 },
  { selector: '#LandingFunctionCardAgora', entryY: -50, entryDelay: 0.8 },
];

const BACKGROUND_COLORS = {
  DARK: '#121212',
  LIGHT: '#fff2d4',
};

// ============================================================
// 헬퍼 함수
// ============================================================

/**
 * 카드 진입 애니메이션 생성
 *
 * @description
 * 각 카드가 아래에서 위로 올라오며 등장
 * 팩토리 패턴으로 4개 카드에 대한 중복 코드 제거
 *
 * @param {Object} config - 카드 설정
 * @param {number} index - 카드 인덱스 (ScrollTrigger ID용)
 * @returns {Object} GSAP 타임라인
 */
const createCardEntryAnimation = (config, index) => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: 'center top',
      scrub: 3,
      id: `${ANIMATION_PREFIXES.FUNCTION}-scroll${index + 1}`,
    },
  });

  timeline.fromTo(
    config.selector,
    { y: 800, opacity: 0 },
    { y: config.entryY, opacity: 1, ease: EASINGS.OUT },
    config.entryDelay
  );

  return timeline;
};

/**
 * 카드 퇴장 애니메이션 생성
 *
 * @param {Object} config - 카드 설정
 * @param {number} index - 카드 인덱스
 * @returns {Object} GSAP 타임라인
 */
const createCardExitAnimation = (config, index) => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_3,
      start: '20% top',
      end: 'bottom top',
      scrub: true,
      id: `${ANIMATION_PREFIXES.FUNCTION}-scroll${index + 5}`,
    },
  });

  timeline.to(
    config.selector,
    { y: -800, opacity: 0, ease: EASINGS.IN_OUT },
    (index + 1) * 0.1
  );

  return timeline;
};

// ============================================================
// 내부 애니메이션 생성 함수
// ============================================================

/**
 * 섹션 2 → 3 전환 애니메이션
 *
 * @description
 * - 4개 기능 카드 순차 등장
 * - 기능 설명 텍스트 글자별 애니메이션
 * - 다이아몬드 배경 페이드 인
 */
const createSectionTwoToThreeAnimation = () => {
  // 카드 진입 애니메이션 (4개)
  const cardTimelines = CARD_CONFIGS.map((config, index) => createCardEntryAnimation(config, index));

  // 텍스트 애니메이션
  const textTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: 'center top',
      scrub: 3,
      id: `${ANIMATION_PREFIXES.FUNCTION}-scrollText`,
    },
  });

  const chars = new SplitType(SELECTORS.FEATURE_TEXT, { types: 'lines, words, chars' }).chars;
  if (chars && chars.length > 0) {
    gsap.set(chars, { autoAlpha: 0, y: 100 });
    textTimeline.to(chars, { y: -3, autoAlpha: 1, stagger: { each: 0.04 }, ease: EASINGS.CIRC_OUT }, 1);
  }

  // 섹션 3 표시/숨김
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_2,
    start: '10% top',
    end: '20% top',
    id: `${ANIMATION_PREFIXES.FUNCTION}-display`,
    onEnter: () => {
      gsap.set(SELECTORS.SECTION, { display: 'flex' });
      gsap.set(SELECTORS.BACKGROUND_BLOCK, { backgroundColor: BACKGROUND_COLORS.DARK });
    },
    onEnterBack: () => {
      gsap.set(SELECTORS.SECTION, { display: 'none' });
      gsap.set(SELECTORS.BACKGROUND_BLOCK, { backgroundColor: BACKGROUND_COLORS.LIGHT });
    },
  });

  // 다이아몬드 필드 페이드 인
  const diamondTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: '80% top',
      end: '100% top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.FUNCTION}-diamond-field`,
    },
  });

  diamondTimeline.fromTo(SELECTORS.DIAMOND_FIELD, { opacity: 0 }, { opacity: 1, duration: 0.5 });

  return { cardTimelines, textTimeline, diamondTimeline };
};

/**
 * 섹션 3 → 4 전환 애니메이션
 *
 * @description
 * - 4개 기능 카드 순차 퇴장
 * - 기능 설명 텍스트 페이드 아웃
 * - 다이아몬드 배경 숨김
 */
const createSectionThreeToFourAnimation = () => {
  // 카드 퇴장 애니메이션 (4개)
  const cardTimelines = CARD_CONFIGS.map((config, index) => createCardExitAnimation(config, index));

  // 텍스트 페이드 아웃
  const textTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_3,
      start: '20% top',
      end: 'center top',
      scrub: true,
      id: `${ANIMATION_PREFIXES.FUNCTION}-scroll9`,
    },
  });

  textTimeline.to(`${SELECTORS.FEATURE_TEXT} > *`, { opacity: 0, ease: EASINGS.IN_OUT }, 0);

  // 설명 텍스트 및 다이아몬드 필드 숨김
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_3,
    start: '1% top',
    end: '99% top',
    id: `${ANIMATION_PREFIXES.FUNCTION}-description-text`,
    onEnter: () => {
      gsap.set(`${SELECTORS.DESCRIPTION_TEXT}, ${SELECTORS.DIAMOND_FIELD}`, { opacity: 0 });
    },
    onEnterBack: () => {
      gsap.set(`${SELECTORS.DESCRIPTION_TEXT}, ${SELECTORS.DIAMOND_FIELD}`, { opacity: 1 });
    },
  });

  // 섹션 3 숨김
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_3,
    start: '90% top',
    end: '90% top',
    id: `${ANIMATION_PREFIXES.FUNCTION}-display2`,
    onEnter: () => {
      gsap.set(SELECTORS.SECTION, { display: 'none' });
    },
    onEnterBack: () => {
      gsap.set(SELECTORS.SECTION, { display: 'flex' });
    },
  });

  return { cardTimelines, textTimeline };
};

// ============================================================
// 메인 Export 함수
// ============================================================

/**
 * 랜딩 Function 애니메이션 초기화
 *
 * @returns {Object} 애니메이션 컨트롤러
 */
export const LandingFunctionAnimation = () => {
  killScrollTriggersByPrefix(ANIMATION_PREFIXES.FUNCTION);

  return {
    sectionTwoToThree: createSectionTwoToThreeAnimation(),
    sectionThreeToFour: createSectionThreeToFourAnimation(),
    cleanup: () => {
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.FUNCTION);
    },
  };
};
