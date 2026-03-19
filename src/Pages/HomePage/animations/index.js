/**
 * 랜딩 페이지 애니메이션 모듈
 *
 * 5개의 애니메이션 파일로 분리된 GSAP/ScrollTrigger 애니메이션
 *
 * 구조:
 * - titleAnimations: 섹션 1 (간판, 구름, 태양)
 * - descriptionAnimations: 섹션 2 (배경 텍스트, 설명)
 * - modelAnimations: 3D 모델 (치킨, 책, 아고라, 콜로세움)
 * - functionAnimations: 섹션 3 (기능 카드)
 * - footerAnimations: 섹션 4 (포털, 입장 버튼)
 */

// 유틸리티
export * from './animationUtils';

// 개별 애니메이션
export { LandingTitleAnimation } from './titleAnimations';
export { LandingDescriptionAnimation } from './descriptionAnimations';
export { LandingDescriptionModelAnimation } from './modelAnimations';
export { LandingFunctionAnimation } from './functionAnimations';
export { LandingFooterAnimation } from './footerAnimations';
