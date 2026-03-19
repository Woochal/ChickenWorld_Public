/**
 * 홈 페이지 (랜딩 페이지)
 *
 * 풀페이지 스크롤 효과가 적용된 랜딩 페이지
 * 4개 섹션: Title → Description → Function → Footer
 */
import styled from 'styled-components';
import { useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// 컴포넌트
import LandingTitle from './Components/LandingTitle';
import LandingDescription from './Components/LandingDescription';
import LandingLoading from './Components/LandingLoading';
import LandingFunction from './Components/LandingFunction';
import LandingFooter from './Components/LandingFooter';
import LandingDescriptionCanvas from './Components/LandingDescriptionCanvas';

// 커스텀 훅
import { useSectionScroll, useLandingState, useModelPreload } from './hooks';

// GSAP 플러그인 등록
gsap.registerPlugin(ScrollToPlugin, ScrollTrigger);

const TOTAL_SECTIONS = 4;

const HomePage = () => {
  const containerRef = useRef(null);

  // 로딩/방문 상태 관리
  const { shouldShowLoading, isScrollDisabled } = useLandingState(1);

  // 섹션 스크롤 관리
  const { currentSection, hasScrolledDown } = useSectionScroll({
    totalSections: TOTAL_SECTIONS,
    containerRef,
    isScrollDisabled,
  });

  // 3D 모델 프리로드
  useModelPreload();

  // useLandingState에 currentSection 전달 (Navbar 상태 업데이트)
  useLandingState(currentSection);

  return (
    <Container id="container" ref={containerRef}>
      {shouldShowLoading && <LandingLoading />}

      <Section id="section1" style={{ zIndex: 5, display: 'flex' }}>
        <LandingTitle />
        {currentSection === 1 && !hasScrolledDown && (
          <ScrollIndicator>
            <ScrollArrow id="LandingScrollArrow" />
          </ScrollIndicator>
        )}
      </Section>

      <Section id="section2" style={{ zIndex: 10000 }}>
        <LandingDescription />
      </Section>

      <Section id="section3" style={{ zIndex: 10000 }}>
        <LandingFunction currentSection={currentSection} />
      </Section>

      <Section id="section4" style={{ zIndex: 10002 }}>
        <LandingFooter currentSection={currentSection} />
      </Section>

      <LandingDescriptionCanvas currentSection={currentSection} />

      <BackgroundBlock id="BackgroundBlock" top="0" />

      <TriggerBlock id="triggerBlock1" top="0" />
      <TriggerBlock id="triggerBlock2" top="100vh" />
      <TriggerBlock id="triggerBlock3" top="200vh" />
      <TriggerBlock id="triggerBlock4" top="300vh" />
    </Container>
  );
};

// ============================================================
// Styled Components
// ============================================================

const Container = styled.div`
  position: relative;
  width: 100%;
  height: 400vh;
  overflow-x: hidden;
  flex-direction: column;
  font-size: 10vh;
  font-weight: 900;
  scroll-behavior: smooth;
`;

const Section = styled.section`
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: none;
  justify-content: center;
  align-items: center;
  overflow: hidden;
`;

const ScrollIndicator = styled.div`
  position: absolute;
  bottom: 40px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  opacity: 100;
  animation: fadeIn 0.8s ease forwards 0.8s;
  z-index: 10000000;
`;

const ScrollArrow = styled.div`
  width: 20px;
  height: 20px;
  border-right: 2px solid #000;
  border-bottom: 2px solid #000;
  opacity: 0;
  transform: rotate(45deg);
  animation: bounce 2s infinite;

  @keyframes bounce {
    0%,
    20%,
    50%,
    80%,
    100% {
      transform: translateY(0) rotate(45deg);
    }
    40% {
      transform: translateY(-10px) rotate(45deg);
    }
    60% {
      transform: translateY(-5px) rotate(45deg);
    }
  }
  z-index: 10000000;
`;

const BackgroundBlock = styled.div`
  position: fixed;
  width: 100%;
  height: 100vh;
  top: ${(props) => props.top};
  background-color: ${(props) => props.theme.color.sub3};
  z-index: 1;
`;

const TriggerBlock = styled.div`
  position: absolute;
  width: 100%;
  height: 100vh;
  top: ${(props) => props.top};
`;

export default HomePage;
