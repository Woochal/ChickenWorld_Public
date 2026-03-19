/**
 * 랜딩 페이지 3D 모델 애니메이션
 *
 * 담당 요소:
 * - Chicken 모델 (치킨백과 아이콘)
 * - Book 모델 (도서관 아이콘)
 * - Agora 모델 (토론장 아이콘)
 * - Colosseum 모델 (투기장 아이콘)
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ANIMATION_PREFIXES, EASINGS, killScrollTriggersByPrefix } from './animationUtils';

// ============================================================
// 상수 정의
// ============================================================

const TRIGGER_SELECTORS = {
  BLOCK_1: '#triggerBlock1',
  BLOCK_2: '#triggerBlock2',
};

/**
 * 각 모델의 애니메이션 설정
 *
 * @description
 * 각 모델별로 다른 초기 위치, 최종 위치, 스케일 값을 정의
 * 이 설정을 기반으로 동일한 패턴의 애니메이션을 생성
 */
const MODEL_CONFIGS = {
  chicken: {
    position: {
      from: { x: -12, y: -6 },
      to: { x: -1, y: -1 },
      exit: { y: 10 },
    },
    scale: { from: 2, to: 1.2 },
  },
  book: {
    position: {
      from: { y: 6 },
      to: { y: -2.2 },
      exit: { y: 6 },
    },
    scale: { from: 3, to: 1.6 },
  },
  agora: {
    position: {
      from: { y: 6 },
      to: { y: 1.5 },
      exit: { y: 6 },
    },
    scale: { from: 0.4, to: 0.2 },
  },
  colosseum: {
    position: {
      from: { y: 6 },
      to: { y: 1.5 },
      exit: { y: 6 },
    },
    scale: { from: 0.01, to: 0.006 },
  },
};

// ============================================================
// 팩토리 함수
// ============================================================

/**
 * 3D 모델 애니메이션 생성 팩토리
 *
 * @description
 * 모든 모델이 동일한 애니메이션 패턴을 따르므로 팩토리 패턴으로 중복 제거
 *
 * 애니메이션 구조:
 * 1. 진입 위치 애니메이션 (triggerBlock1 기준)
 * 2. 퇴장 위치 애니메이션 (triggerBlock2 기준)
 * 3. 스케일 애니메이션 (triggerBlock1 기준)
 *
 * @param {Object} ref - React ref (useRef로 생성된 3D 모델 참조)
 * @param {string} name - 모델 이름 (chicken, book, agora, colosseum)
 * @param {Object} config - 애니메이션 설정 (MODEL_CONFIGS에서 가져옴)
 * @returns {Object|null} 생성된 타임라인들 또는 null (ref가 없는 경우)
 *
 * @example
 * const chickenAnimations = createModelAnimation(
 *   modelRefs.chickenRef,
 *   'chicken',
 *   MODEL_CONFIGS.chicken
 * );
 */
const createModelAnimation = (ref, name, config) => {
  if (!ref?.current) return null;

  const model = ref.current;
  const prefix = `${ANIMATION_PREFIXES.MODEL}-${name}`;

  // 1. 진입 위치 애니메이션
  const positionTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: TRIGGER_SELECTORS.BLOCK_1,
      start: 'center top',
      scrub: true,
      id: `${prefix}-position1`,
    },
  });

  positionTimeline.fromTo(
    model.position,
    config.position.from,
    { ...config.position.to, duration: 2, ease: EASINGS.OUT },
    0
  );

  // 2. 퇴장 위치 애니메이션
  const positionTimeline2 = gsap.timeline({
    scrollTrigger: {
      trigger: TRIGGER_SELECTORS.BLOCK_2,
      start: '30% top',
      scrub: 1,
      id: `${prefix}-position2`,
    },
  });

  positionTimeline2.to(
    model.position,
    { ...config.position.exit, duration: 2, ease: EASINGS.OUT },
    0
  );

  // 3. 스케일 애니메이션
  const scaleTimeline = gsap.timeline({
    scrollTrigger: {
      trigger: TRIGGER_SELECTORS.BLOCK_1,
      start: 'center top',
      scrub: true,
      id: `${prefix}-scale`,
    },
  });

  scaleTimeline.fromTo(
    model.scale,
    { scale: config.scale.from },
    { scale: config.scale.to, duration: 1, ease: EASINGS.OUT },
    0
  );

  return { positionTimeline, positionTimeline2, scaleTimeline };
};

// ============================================================
// 메인 Export 함수
// ============================================================

/**
 * 랜딩 3D 모델 애니메이션 초기화
 *
 * @description
 * 4개의 3D 모델에 대한 스크롤 기반 애니메이션 생성
 * 각 모델은 화면에 진입할 때 등장하고, 스크롤 다운 시 퇴장
 *
 * @param {Object} modelRefs - 모델 참조 객체
 * @param {Object} modelRefs.chickenRef - 치킨 모델 ref
 * @param {Object} modelRefs.bookRef - 책 모델 ref
 * @param {Object} modelRefs.agoraRef - 아고라 모델 ref
 * @param {Object} modelRefs.colosseumRef - 콜로세움 모델 ref
 *
 * @returns {Object} 애니메이션 컨트롤러
 *
 * @example
 * // HomePage에서 사용
 * const modelRefs = {
 *   chickenRef: useRef(null),
 *   bookRef: useRef(null),
 *   agoraRef: useRef(null),
 *   colosseumRef: useRef(null),
 * };
 *
 * useEffect(() => {
 *   const animations = LandingDescriptionModelAnimation(modelRefs);
 *   return () => animations.cleanup();
 * }, []);
 */
export const LandingDescriptionModelAnimation = (modelRefs) => {
  killScrollTriggersByPrefix(ANIMATION_PREFIXES.MODEL);

  /**
   * 모든 모델 애니메이션 생성
   */
  const createAllAnimations = () => ({
    chickenAnimation: createModelAnimation(modelRefs.chickenRef, 'chicken', MODEL_CONFIGS.chicken),
    bookAnimation: createModelAnimation(modelRefs.bookRef, 'book', MODEL_CONFIGS.book),
    agoraAnimation: createModelAnimation(modelRefs.agoraRef, 'agora', MODEL_CONFIGS.agora),
    colosseumAnimation: createModelAnimation(modelRefs.colosseumRef, 'colosseum', MODEL_CONFIGS.colosseum),
  });

  const animations = createAllAnimations();

  return {
    ...animations,
    update: () => {
      ScrollTrigger.update();
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.MODEL);
      const newAnimations = createAllAnimations();
      ScrollTrigger.refresh();
      return newAnimations;
    },
    cleanup: () => {
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.MODEL);
    },
  };
};
