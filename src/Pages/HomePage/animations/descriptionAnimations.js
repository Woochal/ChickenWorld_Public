/**
 * 랜딩 페이지 섹션 2 (Description) 애니메이션
 *
 * 담당 요소:
 * - 배경 CHICKEN 텍스트 (정적, 애니메이션)
 * - 섹션 1 → 2 전환
 * - 섹션 2 → 3 전환
 * - 배경색 변경 (흰색 → 검은색)
 * - 설명 텍스트 타이핑 효과
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { TextPlugin } from 'gsap/TextPlugin';
import {
  ANIMATION_PREFIXES,
  EASINGS,
  killScrollTriggersByPrefix,
  createAnimationController,
} from './animationUtils';

// TextPlugin 등록
gsap.registerPlugin(TextPlugin);

// ============================================================
// 상수 정의
// ============================================================

const SELECTORS = {
  SECTION: '#section2',
  CONTAINER: '#LandingDescription',
  FILTER: '#Section2Filter',
  BACKGROUND_TEXT_WRAPPER: '#BackgroundTextWrapper',
  BACKGROUND_TEXT: '.BackgroundText',
  BACKGROUND_ANIMATED_TEXT: '.BackgroundAnimatedText',
  DESCRIPTION_WRAPPER: '#LandingDescriptionWrapper',
  DESCRIPTION_TEXT: '#LandingDescriptionText',
  TRIGGER_BLOCK_1: '#triggerBlock1',
  TRIGGER_BLOCK_2: '#triggerBlock2',
};

const DESCRIPTION_TEXT_CONTENT = '치킨 덕후들을 위한 치킨 커뮤니티 플랫폼!';

// ============================================================
// 헬퍼 함수
// ============================================================

/**
 * 섹션 표시/숨김 토글
 */
const toggleSectionDisplay = (show) => {
  gsap.set(SELECTORS.SECTION, { display: show ? 'flex' : 'none' });
};

/**
 * 설명 텍스트 타이핑 애니메이션
 */
const typeDescriptionText = () => {
  gsap.fromTo(
    SELECTORS.DESCRIPTION_TEXT,
    { text: '' },
    { text: DESCRIPTION_TEXT_CONTENT, duration: 2, delay: 1 }
  );
};

// ============================================================
// 내부 애니메이션 생성 함수
// ============================================================

/**
 * 섹션 1 → 2 전환 애니메이션
 *
 * @description
 * - 섹션 2 페이드 인
 * - 배경 타이틀 위치/스케일 변화
 * - 필터 효과 페이드 인
 * - 설명 텍스트 타이핑 효과
 */
const createSectionOneToTwoAnimation = () => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_1,
      start: 'center top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll1`,
    },
  });

  // 섹션 2 페이드 인
  timeline.fromTo(SELECTORS.SECTION, { opacity: 0 }, { opacity: 1, duration: 0.3 }, 0);

  // 타이틀 래퍼 이동
  timeline.fromTo(
    SELECTORS.BACKGROUND_TEXT_WRAPPER,
    { x: 500, y: -200 },
    { x: -40, y: 0, duration: 1 },
    0
  );

  // 타이틀 래퍼 스케일
  timeline.fromTo(
    SELECTORS.BACKGROUND_TEXT_WRAPPER,
    { scale: 1.4 },
    { scale: 1, duration: 2, ease: EASINGS.OUT },
    0
  );

  // 필터 페이드 인
  timeline.fromTo(SELECTORS.FILTER, { opacity: 0 }, { opacity: 1, duration: 2 }, 0);

  // 설명 래퍼 페이드 인
  timeline.to(SELECTORS.DESCRIPTION_WRAPPER, { opacity: 1, duration: 0.5 }, 2);

  // 설명 텍스트 타이핑 (스크롤 진입 시)
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_1,
    start: 'center top',
    end: 'bottom top',
    id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll2`,
    onEnter: typeDescriptionText,
  });

  // 섹션 3에서 2로 돌아올 때 텍스트 재타이핑
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_2,
    start: 'center top',
    end: 'bottom top',
    id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll3`,
    onEnterBack: typeDescriptionText,
  });

  // 섹션 2 표시/숨김 트리거
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_1,
    start: '10% top',
    end: '20% top',
    id: `${ANIMATION_PREFIXES.DESCRIPTION}-display`,
    onEnter: () => toggleSectionDisplay(true),
    onEnterBack: () => toggleSectionDisplay(false),
  });

  return timeline;
};

/**
 * 섹션 2 → 3 전환 애니메이션
 *
 * @description
 * - 배경 타이틀 위로 이동 + 페이드 아웃
 * - 애니메이션 텍스트 위로 이동 + 색상 변경
 * - 배경색 흰색 → 검은색
 */
const createSectionTwoToThreeAnimation = () => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: 'center top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll4`,
    },
  });

  // 배경 타이틀 이동 및 페이드 아웃
  timeline.to(SELECTORS.BACKGROUND_TEXT_WRAPPER, { y: -600, duration: 2 }, 0);
  timeline.to(
    SELECTORS.BACKGROUND_TEXT_WRAPPER,
    { x: -300, opacity: 0, duration: 1, ease: EASINGS.IN },
    0
  );

  // 애니메이션 텍스트 위로 이동
  timeline.to(SELECTORS.BACKGROUND_ANIMATED_TEXT, { top: '-=50%', duration: 4 }, 0);

  // 애니메이션 텍스트 색상 변경 및 페이드 아웃
  timeline.to(
    SELECTORS.BACKGROUND_ANIMATED_TEXT,
    { color: 'white', opacity: 0, duration: 2, ease: EASINGS.IN },
    0.5
  );

  // 배경색 변경 (흰색 → 검은색)
  timeline.to(
    SELECTORS.CONTAINER,
    { backgroundColor: '#121212', duration: 1, ease: EASINGS.IN },
    0.5
  );

  // 필터 페이드 아웃
  timeline.to(SELECTORS.FILTER, { opacity: 0, duration: 1 }, 0);

  // 섹션 2 숨김 트리거
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK_2,
    start: '80% top',
    end: '90% top',
    id: `${ANIMATION_PREFIXES.DESCRIPTION}-display2`,
    onEnter: () => toggleSectionDisplay(false),
    onEnterBack: () => toggleSectionDisplay(true),
  });

  return timeline;
};

/**
 * 배경 텍스트 애니메이션 속도 조절 (진입 시)
 *
 * @description
 * CSS animation-duration을 GSAP으로 제어
 * 스크롤하면서 배경 텍스트 애니메이션이 느려짐
 */
const createTextAnimationSpeedTimelineIn = () => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_1,
      start: 'center top',
      end: 'bottom top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll5`,
    },
  });

  timeline.to(
    SELECTORS.BACKGROUND_ANIMATED_TEXT,
    {
      animationTimingFunction: 'linear',
      animationDuration: (index, element) => {
        const originalDuration = parseInt(element.getAttribute('animationtime')) || 200;
        return originalDuration * 2; // 2배 느리게
      },
      ease: 'none',
      duration: 1,
    },
    0
  );

  return timeline;
};

/**
 * 배경 텍스트 애니메이션 속도 조절 (퇴장 시)
 *
 * @description
 * 섹션 3으로 넘어가면서 배경 텍스트 애니메이션이 빨라짐
 */
const createTextAnimationSpeedTimelineOut = () => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: 'center top',
      end: 'bottom top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll6`,
    },
  });

  timeline.to(
    SELECTORS.BACKGROUND_ANIMATED_TEXT,
    {
      animationTimingFunction: 'linear',
      animationDuration: (index, element) => {
        const originalDuration = parseInt(element.getAttribute('animationtime')) || 200;
        return originalDuration * 0.5; // 2배 빠르게
      },
      ease: 'none',
      duration: 1,
    },
    0
  );

  return timeline;
};

/**
 * 최종 페이드 아웃 애니메이션
 */
const createFinalTransitionAnimation = () => {
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK_2,
      start: '95% top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.DESCRIPTION}-scroll7`,
    },
  });

  timeline.to(SELECTORS.SECTION, { opacity: 0, duration: 0.01 });

  return timeline;
};

// ============================================================
// 모든 애니메이션 생성
// ============================================================

const createAllAnimations = () => ({
  sectionOneToTwo: createSectionOneToTwoAnimation(),
  sectionTwoToThree: createSectionTwoToThreeAnimation(),
  textAnimationSpeedIn: createTextAnimationSpeedTimelineIn(),
  textAnimationSpeedOut: createTextAnimationSpeedTimelineOut(),
  finalTransition: createFinalTransitionAnimation(),
});

// ============================================================
// 메인 Export 함수
// ============================================================

/**
 * 랜딩 Description 애니메이션 초기화
 *
 * @returns {Object} 애니메이션 컨트롤러
 */
export const LandingDescriptionAnimation = () => {
  killScrollTriggersByPrefix(ANIMATION_PREFIXES.DESCRIPTION);

  const animations = createAllAnimations();

  return {
    ...animations,
    update: () => {
      ScrollTrigger.update();
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.DESCRIPTION);
      gsap.killTweensOf(SELECTORS.SECTION);
      const newAnimations = createAllAnimations();
      ScrollTrigger.refresh();
      return newAnimations;
    },
    cleanup: () => {
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.DESCRIPTION);
    },
  };
};
