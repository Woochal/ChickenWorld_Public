/**
 * 섹션 스크롤 관리 훅
 *
 * 풀페이지 스크롤 효과를 위한 커스텀 훅
 * - 휠, 키보드, 터치 이벤트 처리
 * - 스크롤 쿨다운 (연속 스크롤 방지)
 * - GSAP 기반 부드러운 스크롤
 */
import { useState, useRef, useCallback, useEffect } from 'react';
import { gsap } from 'gsap';

// 스크롤 쿨다운 시간 (ms)
const SCROLL_COOLDOWN = 1500;

/**
 * @param {Object} options - 옵션
 * @param {number} options.totalSections - 전체 섹션 수
 * @param {React.RefObject} options.containerRef - 컨테이너 ref
 * @param {boolean} options.isScrollDisabled - 스크롤 비활성화 여부 (로딩 중 등)
 *
 * @returns {Object} 스크롤 상태와 함수들
 */
const useSectionScroll = ({ totalSections, containerRef, isScrollDisabled = false }) => {
  const [currentSection, setCurrentSection] = useState(1);
  const [hasScrolledDown, setHasScrolledDown] = useState(false);
  const [touchStart, setTouchStart] = useState(null);

  // 스크롤 상태 refs
  const isScrollingRef = useRef(false);
  const scrollTimeoutRef = useRef(null);
  const lastScrollTimeRef = useRef(0);

  /**
   * 스크롤 가능 여부 확인
   */
  const canScrollNow = useCallback(() => {
    if (isScrollDisabled) return false;

    const now = Date.now();
    return !isScrollingRef.current && now - lastScrollTimeRef.current > SCROLL_COOLDOWN;
  }, [isScrollDisabled]);

  /**
   * 스크롤 잠금
   */
  const lockScroll = useCallback((duration = SCROLL_COOLDOWN) => {
    if (scrollTimeoutRef.current) {
      clearTimeout(scrollTimeoutRef.current);
    }

    isScrollingRef.current = true;
    lastScrollTimeRef.current = Date.now();

    scrollTimeoutRef.current = setTimeout(() => {
      isScrollingRef.current = false;
      scrollTimeoutRef.current = null;
    }, duration);
  }, []);

  /**
   * 섹션 이동
   */
  const navigateToSection = useCallback(
    (sectionNumber) => {
      if (!canScrollNow() || sectionNumber === currentSection) return;

      // 섹션 1에서 아래로 이동 시 상태 업데이트
      if (currentSection === 1 && sectionNumber > 1 && !hasScrolledDown) {
        setHasScrolledDown(true);
      }

      lockScroll();
      setCurrentSection(sectionNumber);

      gsap.to(window, {
        duration: 2,
        scrollTo: { y: (sectionNumber - 1) * window.innerHeight },
        ease: 'power2.out',
      });
    },
    [currentSection, lockScroll, canScrollNow, hasScrolledDown]
  );

  /**
   * 방향에 따른 다음 섹션 계산
   */
  const getNextSection = useCallback(
    (direction) => {
      return Math.min(Math.max(currentSection + direction, 1), totalSections);
    },
    [currentSection, totalSections]
  );

  // 휠 이벤트
  useEffect(() => {
    const handleWheel = (e) => {
      e.preventDefault();
      if (!canScrollNow()) return;

      const direction = e.deltaY > 0 ? 1 : -1;
      const nextSection = getNextSection(direction);

      if (currentSection === 1 && direction > 0 && !hasScrolledDown) {
        setHasScrolledDown(true);
      }

      if (nextSection !== currentSection) {
        navigateToSection(nextSection);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('wheel', handleWheel, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('wheel', handleWheel);
      }
    };
  }, [containerRef, currentSection, navigateToSection, canScrollNow, hasScrolledDown, getNextSection]);

  // 스크롤 이벤트 (섹션 동기화)
  useEffect(() => {
    const handleScroll = () => {
      if (!isScrollingRef.current) {
        const scrollPosition = window.scrollY;
        const windowHeight = window.innerHeight;
        const sectionIndex = Math.floor(scrollPosition / windowHeight + 0.5);
        const newSection = Math.min(Math.max(sectionIndex + 1, 1), totalSections);

        if (newSection !== currentSection) {
          setCurrentSection(newSection);
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentSection, totalSections]);

  // 키보드 이벤트
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (!canScrollNow()) return;

      let direction = 0;

      switch (e.key) {
        case 'ArrowDown':
        case 'PageDown':
          direction = 1;
          if (currentSection === 1 && !hasScrolledDown) {
            setHasScrolledDown(true);
          }
          break;
        case 'ArrowUp':
        case 'PageUp':
          direction = -1;
          break;
        default:
          return;
      }

      const nextSection = getNextSection(direction);
      if (nextSection !== currentSection) {
        e.preventDefault();
        navigateToSection(nextSection);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [currentSection, navigateToSection, canScrollNow, hasScrolledDown, getNextSection]);

  // 터치 이벤트
  useEffect(() => {
    const handleTouchStart = (e) => {
      if (!canScrollNow()) return;
      setTouchStart(e.touches[0].clientY);
    };

    const handleTouchMove = (e) => {
      if (!canScrollNow() || !touchStart) return;

      const touchEnd = e.touches[0].clientY;
      const diff = touchStart - touchEnd;

      if (Math.abs(diff) < 50) return;

      const direction = diff > 0 ? 1 : -1;
      const nextSection = getNextSection(direction);

      if (nextSection !== currentSection) {
        e.preventDefault();
        navigateToSection(nextSection);
        setTouchStart(null);
      }
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('touchstart', handleTouchStart, { passive: true });
      container.addEventListener('touchmove', handleTouchMove, { passive: false });
    }

    return () => {
      if (container) {
        container.removeEventListener('touchstart', handleTouchStart);
        container.removeEventListener('touchmove', handleTouchMove);
      }
    };
  }, [containerRef, touchStart, currentSection, navigateToSection, canScrollNow, getNextSection]);

  // 새로고침 시 스크롤 초기화
  useEffect(() => {
    const isRefresh =
      window.performance?.navigation?.type === 1 ||
      window.performance?.getEntriesByType?.('navigation')?.[0]?.type === 'reload';

    if (isRefresh) {
      window.scrollTo(0, 0);
      setTimeout(() => {
        window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
        setCurrentSection(1);
        setHasScrolledDown(false);
      }, 50);
    }
  }, []);

  return {
    currentSection,
    hasScrolledDown,
    navigateToSection,
    canScrollNow,
  };
};

export default useSectionScroll;
