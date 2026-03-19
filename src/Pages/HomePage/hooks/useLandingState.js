/**
 * 랜딩 페이지 상태 관리 훅
 *
 * 로딩, 방문 상태, 애니메이션 초기화 관리
 */
import { useState, useEffect, useRef } from 'react';
import { useRecoilState, useSetRecoilState } from 'recoil';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  loadingFinished,
  hasVisitedHome,
  showNavbar,
  landingSection,
} from '../../../Atom/LandingAtom';
import {
  LandingDescriptionAnimation,
  LandingFunctionAnimation,
  LandingFooterAnimation,
} from '../animations';

/**
 * @param {number} currentSection - 현재 섹션 번호
 *
 * @returns {Object} 로딩/방문 상태
 */
const useLandingState = (currentSection) => {
  const [shouldShowLoading, setShouldShowLoading] = useState(true);
  const [isLoadingFinished, setLoadingFinished] = useRecoilState(loadingFinished);
  const [visited, setVisited] = useRecoilState(hasVisitedHome);
  const animationsInitialized = useRef(false);

  // Navbar/섹션 상태
  const setShowNavbarState = useSetRecoilState(showNavbar);
  const setLandingSectionState = useSetRecoilState(landingSection);

  // 방문 상태에 따른 로딩 표시 결정
  useEffect(() => {
    if (visited) {
      setShouldShowLoading(false);
      setLoadingFinished(true);
    } else {
      setShouldShowLoading(true);
    }
  }, [visited, setLoadingFinished]);

  // 로딩 완료 시 방문 상태 업데이트
  useEffect(() => {
    if (isLoadingFinished && !visited) {
      setVisited(true);
    }
  }, [isLoadingFinished, visited, setVisited]);

  // 애니메이션 초기화
  useEffect(() => {
    if (isLoadingFinished || (visited && !shouldShowLoading)) {
      if (!animationsInitialized.current) {
        gsap.set('#section1', { display: 'flex' });
        ScrollTrigger.refresh();

        const descriptionAnim = LandingDescriptionAnimation();
        const functionAnim = LandingFunctionAnimation();
        const footerAnim = LandingFooterAnimation();

        descriptionAnim.update?.();
        functionAnim.update?.();
        footerAnim.update?.();

        animationsInitialized.current = true;
      }
    }

    return () => {
      animationsInitialized.current = false;
    };
  }, [isLoadingFinished, visited, shouldShowLoading]);

  // 로딩 중 스크롤 비활성화
  useEffect(() => {
    if (shouldShowLoading && !isLoadingFinished) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }

    return () => {
      document.body.style.overflow = '';
    };
  }, [shouldShowLoading, isLoadingFinished]);

  // 현재 섹션에 따른 Navbar 표시
  useEffect(() => {
    setLandingSectionState(currentSection);
    const shouldShowNavbar = currentSection === 1 || currentSection === 4;
    setShowNavbarState(shouldShowNavbar);
  }, [currentSection, setShowNavbarState, setLandingSectionState]);

  return {
    shouldShowLoading,
    isLoadingFinished,
    isScrollDisabled: shouldShowLoading && !isLoadingFinished,
  };
};

export default useLandingState;
