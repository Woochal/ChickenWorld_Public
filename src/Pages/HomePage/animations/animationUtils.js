/**
 * GSAP 애니메이션 공통 유틸리티
 *
 * 모든 랜딩 페이지 애니메이션에서 공유하는 헬퍼 함수들
 */
import { ScrollTrigger } from 'gsap/all';

/**
 * 애니메이션 ID 프리픽스 상수
 *
 * 각 섹션별로 고유한 프리픽스를 사용하여 ScrollTrigger 인스턴스를 구분
 */
export const ANIMATION_PREFIXES = {
  TITLE: 'landingTitle',
  DESCRIPTION: 'description',
  MODEL: 'model',
  FUNCTION: 'function',
  FOOTER: 'footer',
};

/**
 * 기본 애니메이션 설정값
 */
export const DEFAULT_DURATIONS = {
  FAST: 0.2,
  NORMAL: 0.5,
  SLOW: 1,
  VERY_SLOW: 2,
};

/**
 * 기본 이징 함수
 */
export const EASINGS = {
  IN: 'power1.in',
  OUT: 'power1.out',
  IN_OUT: 'power1.inOut',
  CIRC_OUT: 'circ.out',
  SINE_IN_OUT: 'sine.inOut',
};

/**
 * 특정 프리픽스를 가진 모든 ScrollTrigger 인스턴스 제거
 *
 * @description
 * GSAP ScrollTrigger는 명시적으로 제거하지 않으면 메모리에 남아있음
 * 컴포넌트 언마운트 시 또는 애니메이션 재초기화 시 반드시 호출 필요
 *
 * @param {string} prefix - 제거할 ScrollTrigger의 ID 프리픽스
 *
 * @example
 * // 'landingTitle' 프리픽스를 가진 모든 트리거 제거
 * killScrollTriggersByPrefix('landingTitle');
 * // landingTitle-scroll1, landingTitle-scroll2 등 모두 제거됨
 */
export const killScrollTriggersByPrefix = (prefix) => {
  ScrollTrigger.getAll().forEach((trigger) => {
    if (trigger.vars.id && trigger.vars.id.includes(prefix)) {
      trigger.kill();
    }
  });
};

/**
 * 여러 프리픽스의 ScrollTrigger 인스턴스 일괄 제거
 *
 * @param {string[]} prefixes - 제거할 프리픽스 배열
 */
export const killMultipleScrollTriggers = (prefixes) => {
  prefixes.forEach((prefix) => killScrollTriggersByPrefix(prefix));
};

/**
 * 표준화된 애니메이션 컨트롤러 생성
 *
 * @description
 * 모든 애니메이션 함수가 동일한 인터페이스를 가지도록 표준화
 * update와 cleanup 메서드를 자동으로 생성
 *
 * @param {Object} config - 컨트롤러 설정
 * @param {string} config.prefix - 애니메이션 ID 프리픽스
 * @param {Function} config.createAnimations - 애니메이션 생성 함수
 * @param {Object} [config.initialAnimations] - 초기 애니메이션 결과 (선택)
 *
 * @returns {Object} 애니메이션 컨트롤러
 * @returns {Function} returns.update - ScrollTrigger 업데이트 및 재생성
 * @returns {Function} returns.cleanup - 모든 관련 트리거 제거
 *
 * @example
 * const controller = createAnimationController({
 *   prefix: ANIMATION_PREFIXES.TITLE,
 *   createAnimations: () => ({
 *     timeline1: createFirstAnimation(),
 *     timeline2: createSecondAnimation(),
 *   }),
 * });
 *
 * // 컴포넌트 언마운트 시
 * controller.cleanup();
 */
export const createAnimationController = ({ prefix, createAnimations, initialAnimations }) => {
  return {
    ...initialAnimations,

    /**
     * ScrollTrigger 업데이트 및 애니메이션 재생성
     * 윈도우 리사이즈나 라우터 네비게이션 후 호출
     */
    update: () => {
      ScrollTrigger.update();
      killScrollTriggersByPrefix(prefix);
      const newAnimations = createAnimations();
      ScrollTrigger.refresh();
      return newAnimations;
    },

    /**
     * 모든 관련 ScrollTrigger 인스턴스 정리
     * 컴포넌트 언마운트 시 반드시 호출
     */
    cleanup: () => {
      killScrollTriggersByPrefix(prefix);
    },
  };
};

/**
 * DOM 요소 존재 여부 확인
 *
 * @description
 * 애니메이션 실행 전 필요한 DOM 요소가 있는지 확인
 * 없으면 애니메이션 실행 중단 (에러 방지)
 *
 * @param {string[]} selectors - 확인할 CSS 선택자 배열
 * @returns {boolean} 모든 요소가 존재하면 true
 *
 * @example
 * if (!checkElementsExist(['#section1', '#LandingTitle'])) {
 *   console.warn('필요한 요소가 없습니다');
 *   return;
 * }
 */
export const checkElementsExist = (selectors) => {
  for (const selector of selectors) {
    if (!document.querySelector(selector)) {
      console.warn(`애니메이션 초기화 실패: ${selector} 요소를 찾을 수 없습니다`);
      return false;
    }
  }
  return true;
};

/**
 * 반복 애니메이션 생성 헬퍼
 *
 * @description
 * yoyo(왕복) 애니메이션을 쉽게 생성하기 위한 헬퍼
 * 주로 떠다니는 효과, 호버 효과 등에 사용
 *
 * @param {Object} gsapInstance - gsap 인스턴스
 * @param {string} target - 애니메이션 대상 선택자
 * @param {Object} vars - GSAP 애니메이션 변수
 * @param {number} [duration=2.5] - 애니메이션 지속 시간
 *
 * @example
 * // 구름이 위아래로 둥실둥실 떠다니는 효과
 * createFloatingAnimation(gsap, '#cloud', { y: 20 }, 3);
 */
export const createFloatingAnimation = (gsapInstance, target, vars, duration = 2.5) => {
  return gsapInstance.to(target, {
    ...vars,
    duration,
    repeat: -1,
    yoyo: true,
    ease: EASINGS.SINE_IN_OUT,
  });
};

/**
 * ScrollTrigger 기본 설정 생성
 *
 * @param {string} id - 트리거 ID
 * @param {string} trigger - 트리거 요소 선택자
 * @param {string} [start='top top'] - 시작 위치
 * @param {string} [end] - 종료 위치
 * @param {boolean} [scrub=true] - 스크럽 여부
 *
 * @returns {Object} ScrollTrigger 설정 객체
 */
export const createScrollTriggerConfig = (id, trigger, start = 'top top', end, scrub = true) => ({
  trigger,
  start,
  ...(end && { end }),
  scrub: scrub === true ? 1 : scrub,
  id,
});
