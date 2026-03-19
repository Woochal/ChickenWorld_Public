import { useEffect, useRef } from 'react';
import styled from 'styled-components';
import { useTheme } from 'styled-components';
import { useSetRecoilState } from 'recoil';
import { loadingFinished } from '../../../Atom/LandingAtom';
import { useMatterPhysics } from '../hooks/useMatterPhysics';
import gsap from 'gsap';

const LandingLoading = () => {
  const theme = useTheme();
  const setLoadingFinished = useSetRecoilState(loadingFinished);

  const physicsRef = useRef(null);
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const isComplete = useMatterPhysics(physicsRef, containerRef, textRef, theme);

  useEffect(() => {
    // 애니메이션 종료 시 화면 fade out 처리
    if (isComplete) {
      gsap.to('#loading-container', {
        opacity: 0,
        duration: 1,
        ease: 'power2.inOut',
        onComplete: () => {
          setLoadingFinished(true);
        },
      });
    }
  }, [isComplete, setLoadingFinished]);

  return (
    <Container id="loading-container" ref={containerRef}>
      <PhysicsContainer ref={physicsRef} />
      <LoadingText id="loading-text" ref={textRef} style={{ opacity: 0 }}>
        온 세상이 치킨이다!
      </LoadingText>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  /* background-color: ${(props) => props.theme.colors.sub3}; */
  position: fixed;
  top: 0;
  left: 0;
  z-index: 10000;
  display: flex;
  justify-content: center;
  align-items: center;
`;

const PhysicsContainer = styled.div`
  width: 100%;
  height: 100vh;
  position: absolute;
  top: 0;
  left: 0;
`;

const LoadingText = styled.div`
  font-size: clamp(30px, 12vw, 200px);
  color: #ffffff;
  z-index: 1;
  text-align: center;
  text-shadow: 0 0 10px rgba(0, 0, 0, 0.5);
  letter-spacing: -2vw;
  font-family: 'CookieRun-Black';
`;

export default LandingLoading;
