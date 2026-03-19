/**
 * 랜딩 페이지 섹션 1 (Title) 애니메이션
 *
 * 담당 요소:
 * - 치킨월드 간판 (SDiv)
 * - 배경 월드 이미지
 * - 구름 애니메이션 (대/중/소)
 * - 태양 애니메이션
 * - 스크롤 화살표
 * - 섹션 1 → 2 전환 애니메이션
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import SplitType from 'split-type';
import {
  ANIMATION_PREFIXES,
  EASINGS,
  killScrollTriggersByPrefix,
  createAnimationController,
  checkElementsExist,
} from './animationUtils';

// ============================================================
// 상수 정의
// ============================================================

/**
 * Title 섹션에서 사용하는 DOM 선택자
 */
const SELECTORS = {
  SECTION: '#section1',
  CONTAINER: '#LandingTitleContainer',
  MIDDLE: '#LandingTitleMiddle',
  FRONT: '#LandingTitleFront',
  SDIV: '#LandingTitleSDiv',
  SIGN_TEXT: '#LandingTitleSignText',
  WORLD_IMAGE: '#LandingTitleWorldImage',
  SUN_IMAGE: '#LandingTitleSunImage',
  CLOUD_SMALL: '#LandingTitleCloudSmallImage',
  CLOUD_MEDIUM: '#LandingTitleCloudMediumImage',
  CLOUD_LARGE: '#LandingTitleCloudLargeImage',
  SCROLL_ARROW: '#LandingScrollArrow',
  TRIGGER_BLOCK: '#triggerBlock1',
};

/**
 * 배경 요소 애니메이션 설정
 * 각 요소별 floating 효과 파라미터
 */
const FLOATING_CONFIGS = {
  world: { y: 20, duration: 2.5 },
  cloudLarge: { y: 10, duration: 3.5 },
  cloudMedium: { y: -10, duration: 3 },
  cloudSmall: { y: 30, duration: 3 },
  sun: { y: -35, duration: 4 },
  sunRotation: { rotation: 15, duration: 2.5 },
};

/**
 * 초기 애니메이션 딜레이 오프셋
 */
const INITIAL_DELAYS = {
  SDIV_DROP: 0.3,
  SDIV_BOUNCE: 0.45,
  WORLD: 1,
  CLOUD_LARGE: 1.5,
  CLOUD_MEDIUM: 1.7,
  CLOUD_SMALL: 1.9,
  SUN: 2.1,
  SCROLL_ARROW: 3,
};

// ============================================================
// 헬퍼 함수
// ============================================================

/**
 * 떠다니는 애니메이션 시작 (무한 반복, yoyo)
 *
 * @description
 * 구름, 태양, 월드 이미지 등이 위아래로 둥실둥실 떠다니는 효과
 * repeat: -1 (무한 반복), yoyo: true (왕복)
 *
 * @param {string} target - 대상 요소 선택자
 * @param {Object} config - 애니메이션 설정 { y, duration }
 */
const startFloatingAnimation = (target, config) => {
  gsap.to(target, {
    y: config.y,
    ease: EASINGS.SINE_IN_OUT,
    duration: config.duration,
    repeat: -1,
    yoyo: true,
  });
};

/**
 * 모든 배경 요소의 떠다니는 애니메이션 시작
 *
 * @description
 * 첫 마운트가 아닐 때 (페이지 재방문 시) 바로 시작
 * 첫 마운트 시에는 초기 애니메이션 완료 후 onComplete에서 호출됨
 */
const startAllFloatingAnimations = () => {
  startFloatingAnimation(SELECTORS.WORLD_IMAGE, FLOATING_CONFIGS.world);
  startFloatingAnimation(SELECTORS.CLOUD_LARGE, FLOATING_CONFIGS.cloudLarge);
  startFloatingAnimation(SELECTORS.CLOUD_MEDIUM, FLOATING_CONFIGS.cloudMedium);
  startFloatingAnimation(SELECTORS.CLOUD_SMALL, FLOATING_CONFIGS.cloudSmall);
  startFloatingAnimation(SELECTORS.SUN_IMAGE, FLOATING_CONFIGS.sun);

  // 태양 회전 애니메이션 (별도)
  gsap.to(SELECTORS.SUN_IMAGE, {
    rotation: FLOATING_CONFIGS.sunRotation.rotation,
    ease: EASINGS.SINE_IN_OUT,
    duration: FLOATING_CONFIGS.sunRotation.duration,
    repeat: -1,
    yoyo: true,
  });
};

// ============================================================
// 내부 애니메이션 생성 함수
// ============================================================

/**
 * SDiv (간판) 등장 애니메이션 생성
 *
 * @description
 * 간판이 위에서 떨어지면서 착지 시 바운스 효과
 * 1. 위에서 떨어짐 (y: -1000 → 0)
 * 2. 살짝 찌그러짐 (scaleX↑, scaleY↓)
 * 3. 원래대로 복귀
 *
 * @param {Object} timeline - GSAP 타임라인
 * @param {number} baseDelay - 기본 딜레이
 */
const addSDivAnimation = (timeline, baseDelay) => {
  // 1. 위에서 떨어지는 애니메이션
  timeline.fromTo(
    SELECTORS.SDIV,
    { opacity: 0, y: -1000 },
    { opacity: 1, y: 0, duration: 0.2, delay: baseDelay + INITIAL_DELAYS.SDIV_DROP },
    0
  );

  // 2. 착지 시 바운스 (찌그러짐)
  timeline.fromTo(
    SELECTORS.SDIV,
    { scaleX: 1, scaleY: 1 },
    {
      scaleX: 1.1,
      scaleY: 0.8,
      ease: EASINGS.CIRC_OUT,
      duration: 0.3,
      delay: baseDelay + INITIAL_DELAYS.SDIV_BOUNCE,
      onComplete: () => {
        // 3. 원래 크기로 복귀
        gsap.to(SELECTORS.SDIV, {
          scaleX: 1,
          scaleY: 1,
          duration: 0.2,
          ease: EASINGS.IN,
        });
      },
    },
    0
  );

  // 살짝 위로 튀었다가 내려오는 효과
  timeline.fromTo(
    SELECTORS.SDIV,
    { y: 0 },
    {
      y: 15,
      duration: 0.3,
      delay: baseDelay + INITIAL_DELAYS.SDIV_BOUNCE,
      onComplete: () => {
        gsap.to(SELECTORS.SDIV, { y: 0, duration: 0.2, ease: EASINGS.IN });
      },
    },
    0
  );
};

/**
 * 간판 텍스트 글자별 애니메이션
 *
 * @description
 * "치킨월드" 글자가 하나씩 튀어나오는 효과
 * SplitType 라이브러리로 글자 분리 후 stagger 애니메이션
 *
 * @param {Object} timeline - GSAP 타임라인
 */
const addSignTextAnimation = (timeline) => {
  const chars = new SplitType(SELECTORS.SIGN_TEXT, { types: 'lines, words, chars' }).chars;

  if (!chars || chars.length === 0) return;

  gsap.set(chars, { autoAlpha: 0, y: 100 });

  timeline.to(chars, {
    y: -3,
    autoAlpha: 1,
    stagger: {
      each: 0.04,
      onComplete: function () {
        gsap.to(this.targets()[0], { y: 0, duration: 0.2 });
      },
    },
    duration: 0.4,
    ease: EASINGS.CIRC_OUT,
  });
};

/**
 * 배경 요소 등장 애니메이션 (월드, 구름, 태양)
 *
 * @description
 * 각 요소가 순차적으로 등장한 후 떠다니는 애니메이션 시작
 *
 * @param {Object} timeline - GSAP 타임라인
 * @param {number} baseDelay - 기본 딜레이
 */
const addBackgroundElementsAnimation = (timeline, baseDelay) => {
  // 월드 이미지
  timeline.fromTo(
    SELECTORS.WORLD_IMAGE,
    { opacity: 0, scale: 0.5 },
    {
      opacity: 1,
      scale: 1.3,
      ease: EASINGS.OUT,
      duration: 0.3,
      delay: baseDelay + INITIAL_DELAYS.WORLD,
      onComplete: () => {
        gsap.to(SELECTORS.WORLD_IMAGE, {
          scale: 1.15,
          duration: 0.2,
          ease: EASINGS.IN,
          onComplete: () => startFloatingAnimation(SELECTORS.WORLD_IMAGE, FLOATING_CONFIGS.world),
        });
      },
    },
    0
  );

  // 구름 (대)
  timeline.fromTo(
    SELECTORS.CLOUD_LARGE,
    { opacity: 0, y: -20, scale: 0.5 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      ease: EASINGS.IN_OUT,
      duration: 0.5,
      delay: baseDelay + INITIAL_DELAYS.CLOUD_LARGE,
      onComplete: () => startFloatingAnimation(SELECTORS.CLOUD_LARGE, FLOATING_CONFIGS.cloudLarge),
    },
    0
  );

  // 구름 (중)
  timeline.fromTo(
    SELECTORS.CLOUD_MEDIUM,
    { opacity: 0, y: -60, scale: 0.5 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      ease: EASINGS.IN_OUT,
      duration: 0.5,
      delay: baseDelay + INITIAL_DELAYS.CLOUD_MEDIUM,
      onComplete: () =>
        startFloatingAnimation(SELECTORS.CLOUD_MEDIUM, FLOATING_CONFIGS.cloudMedium),
    },
    0
  );

  // 구름 (소)
  timeline.fromTo(
    SELECTORS.CLOUD_SMALL,
    { opacity: 0, y: -100, scale: 0.5 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      ease: EASINGS.IN_OUT,
      duration: 0.5,
      delay: baseDelay + INITIAL_DELAYS.CLOUD_SMALL,
      onComplete: () => startFloatingAnimation(SELECTORS.CLOUD_SMALL, FLOATING_CONFIGS.cloudSmall),
    },
    0
  );

  // 태양
  timeline.fromTo(
    SELECTORS.SUN_IMAGE,
    { opacity: 0, y: 100, scale: 0.5 },
    {
      opacity: 1,
      y: 0,
      scale: 1,
      ease: EASINGS.IN_OUT,
      duration: 0.5,
      delay: baseDelay + INITIAL_DELAYS.SUN,
      onComplete: () => {
        startFloatingAnimation(SELECTORS.SUN_IMAGE, FLOATING_CONFIGS.sun);
        // 태양 회전
        gsap.to(SELECTORS.SUN_IMAGE, {
          rotation: FLOATING_CONFIGS.sunRotation.rotation,
          ease: EASINGS.SINE_IN_OUT,
          duration: FLOATING_CONFIGS.sunRotation.duration,
          repeat: -1,
          yoyo: true,
        });
      },
    },
    0
  );

  // 스크롤 화살표
  gsap.fromTo(
    SELECTORS.SCROLL_ARROW,
    { opacity: 0 },
    {
      opacity: 1,
      duration: 1,
      ease: EASINGS.IN_OUT,
      delay: baseDelay + INITIAL_DELAYS.SCROLL_ARROW,
    }
  );
};

// ============================================================
// 메인 애니메이션 함수
// ============================================================

/**
 * 초기 애니메이션 생성 (첫 로딩 시)
 *
 * @param {boolean} isFirstMount - 첫 마운트 여부
 * @returns {Object} GSAP 타임라인
 */
const createInitialAnimation = (isFirstMount) => {
  const timeline = gsap.timeline();

  // 초기 상태 설정
  gsap.set(`${SELECTORS.MIDDLE}, ${SELECTORS.FRONT}`, { opacity: 1, duration: 0.01 });

  if (isFirstMount) {
    // 첫 마운트: 전체 등장 애니메이션
    timeline.to(SELECTORS.SECTION, { display: 'flex', duration: 0.0001 }, 0);

    const baseDelay = 0;
    addSDivAnimation(timeline, baseDelay);
    addSignTextAnimation(timeline);
    addBackgroundElementsAnimation(timeline, baseDelay);
  } else {
    // 재방문: 떠다니는 애니메이션만 바로 시작
    startAllFloatingAnimations();
  }

  return timeline;
};

/**
 * 스크롤 애니메이션 생성 (섹션 1 → 2 전환)
 *
 * @description
 * ScrollTrigger를 사용한 스크롤 기반 애니메이션
 * - 섹션 1 요소들이 축소되면서 위로 사라짐
 * - 섹션 2가 나타나기 시작
 *
 * @returns {Object} 생성된 타임라인들
 */
const createScrollAnimation = () => {
  // 타임라인 1: 중앙 요소 축소
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK,
      start: 'top top',
      end: `+=${window.innerHeight}`,
      scrub: true,
      id: `${ANIMATION_PREFIXES.TITLE}-scroll1`,
    },
  });

  timeline.fromTo(
    SELECTORS.MIDDLE,
    { scale: 1 },
    { scale: 0.4, duration: 0.5, ease: EASINGS.OUT },
    0
  );

  // 타임라인 2: 섹션 1 → 2 전환
  const timelineOneToTwo = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK,
      start: '30% top',
      scrub: 1,
      id: `${ANIMATION_PREFIXES.TITLE}-scroll2`,
    },
  });

  timelineOneToTwo.fromTo(
    SELECTORS.MIDDLE,
    { y: 0 },
    { y: -1000, duration: 1, ease: EASINGS.OUT },
    0
  );
  timeline.fromTo(SELECTORS.FRONT, { y: 0 }, { y: -1000, duration: 1, ease: EASINGS.IN }, 0);
  timelineOneToTwo.to(
    `${SELECTORS.CONTAINER}, ${SELECTORS.SECTION}`,
    { opacity: 0, duration: 0.3, ease: EASINGS.OUT },
    0
  );

  // 섹션 1 표시/숨김 트리거
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK,
    start: '90% top',
    end: '100% top',
    id: `${ANIMATION_PREFIXES.TITLE}-display`,
    onEnter: () => {
      gsap.set(SELECTORS.SECTION, { display: 'none' });
    },
    onEnterBack: () => {
      gsap.set(SELECTORS.SECTION, { display: 'flex' });
    },
  });

  return { timeline, timelineOneToTwo };
};

// ============================================================
// 메인 Export 함수
// ============================================================

/**
 * 랜딩 타이틀 애니메이션 초기화
 *
 * @description
 * 섹션 1의 모든 애니메이션을 초기화하고 컨트롤러 반환
 *
 * @param {boolean} isFirstMount - 첫 마운트 여부
 * @returns {Object} 애니메이션 컨트롤러 { initialAnimation, scrollAnimations, update, cleanup }
 *
 * @example
 * // 컴포넌트에서 사용
 * useEffect(() => {
 *   const animations = LandingTitleAnimation(isFirstMount);
 *
 *   return () => animations.cleanup();
 * }, [isFirstMount]);
 */
export const LandingTitleAnimation = (isFirstMount) => {
  // 기존 트리거 정리
  killScrollTriggersByPrefix(ANIMATION_PREFIXES.TITLE);

  // 애니메이션 생성
  const initialAnimation = createInitialAnimation(isFirstMount);
  const scrollAnimations = createScrollAnimation();

  // 컨트롤러 반환
  return {
    initialAnimation,
    scrollAnimations,
    ...createAnimationController({
      prefix: ANIMATION_PREFIXES.TITLE,
      createAnimations: createScrollAnimation,
    }),
  };
};
