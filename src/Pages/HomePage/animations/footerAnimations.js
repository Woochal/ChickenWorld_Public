/**
 * 랜딩 페이지 섹션 4 (Footer) 애니메이션
 *
 * 담당 요소:
 * - 포털 이미지
 * - 3D 캔버스 래퍼
 * - 입장 버튼
 * - 배경색 전환 (검은색 → 밝은색)
 */
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/all';
import { ANIMATION_PREFIXES, EASINGS, killScrollTriggersByPrefix } from './animationUtils';

// ============================================================
// 상수 정의
// ============================================================

const SELECTORS = {
  SECTION: '#section4',
  PORTAL_IMAGE: '#LandingFooterPortalImg',
  CANVAS_WRAPPER: '#LandingFooterCanvasWrapper',
  BUTTON_DIV: '#LandingFooterButtonDiv',
  BACKGROUND_BLOCK: '#BackgroundBlock',
  TRIGGER_BLOCK: '#triggerBlock3',
};

const BACKGROUND_COLORS = {
  DARK: '#121212',
  LIGHT: '#fff2d4',
};

// ============================================================
// 내부 애니메이션 생성 함수
// ============================================================

/**
 * 섹션 3 → 4 전환 애니메이션
 *
 * @description
 * - 포털 이미지와 캔버스 아래에서 등장
 * - 입장 버튼 팝업 효과
 * - 배경색 검은색 → 밝은색 전환
 */
const createSectionThreeToFourAnimation = () => {
  // 포털 및 캔버스 진입
  const timeline = gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK,
      start: 'center top',
      scrub: 3,
      id: `${ANIMATION_PREFIXES.FOOTER}-scroll1`,
    },
  });

  timeline.fromTo(
    `${SELECTORS.PORTAL_IMAGE}, ${SELECTORS.CANVAS_WRAPPER}`,
    { opacity: 0, y: 1000 },
    { opacity: 1, y: 0, ease: EASINGS.IN_OUT }
  );

  // 입장 버튼 팝업
  gsap.timeline({
    scrollTrigger: {
      trigger: SELECTORS.TRIGGER_BLOCK,
      start: 'center top',
      end: 'bottom top',
      id: `${ANIMATION_PREFIXES.FOOTER}-scroll2`,
      onEnter: () => {
        gsap.fromTo(
          SELECTORS.BUTTON_DIV,
          { opacity: 0, scale: 0.5, y: 30 },
          { opacity: 1, scale: 1, y: 0, duration: 0.5, delay: 1.5, ease: EASINGS.IN_OUT }
        );
      },
      onEnterBack: () => {
        gsap.to(SELECTORS.BUTTON_DIV, {
          opacity: 0,
          scale: 0.5,
          y: 300,
          duration: 0.5,
          ease: EASINGS.IN_OUT,
        });
      },
    },
  });

  // 섹션 4 표시/숨김
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK,
    start: '10% top',
    end: '20% top',
    id: `${ANIMATION_PREFIXES.FOOTER}-display`,
    onEnter: () => {
      gsap.set(SELECTORS.SECTION, { display: 'flex' });
    },
    onEnterBack: () => {
      gsap.set(SELECTORS.SECTION, { display: 'none' });
    },
  });

  // 배경색 전환
  ScrollTrigger.create({
    trigger: SELECTORS.TRIGGER_BLOCK,
    start: '80% top',
    end: '90% top',
    id: `${ANIMATION_PREFIXES.FOOTER}-bg`,
    onEnter: () => {
      gsap.to(SELECTORS.BACKGROUND_BLOCK, { backgroundColor: BACKGROUND_COLORS.LIGHT });
    },
    onEnterBack: () => {
      gsap.to(SELECTORS.BACKGROUND_BLOCK, { backgroundColor: BACKGROUND_COLORS.DARK });
    },
  });

  return { timeline };
};

// ============================================================
// 메인 Export 함수
// ============================================================

/**
 * 랜딩 Footer 애니메이션 초기화
 *
 * @returns {Object} 애니메이션 컨트롤러
 */
export const LandingFooterAnimation = () => {
  killScrollTriggersByPrefix(ANIMATION_PREFIXES.FOOTER);

  return {
    sectionThreeToFour: createSectionThreeToFourAnimation(),
    cleanup: () => {
      killScrollTriggersByPrefix(ANIMATION_PREFIXES.FOOTER);
    },
  };
};
