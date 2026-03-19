import { useEffect, useState, useRef } from 'react';
import styled from 'styled-components';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import Agora from './Model/Agora';
import Colosseum from './Model/Colosseum';
import Book from './Model/Book';
import Chicken from './Model/Chicken';
import { LandingDescriptionModelAnimation } from '../animations';
import { Perf } from 'r3f-perf';

const LandingDescriptionCanvas = ({ currentSection = 0 }) => {
  // 최적화를 위한 상태 및 참조 추가
  const [isActive, setIsActive] = useState(false);
  const canvasRef = useRef(null);

  // 모델 참조들
  const chickenRef = useRef(null);
  const colosseumRef = useRef(null);
  const agoraRef = useRef(null);
  const bookRef = useRef(null);

  const modelRefs = {
    chickenRef,
    colosseumRef,
    agoraRef,
    bookRef,
  };

  const animationsRef = useRef(null);
  const animationInitTimeoutRef = useRef(null);

  // 컴포넌트 마운트 시 애니메이션 초기화 시도
  useEffect(() => {
    function tryInitializeAnimation() {
      // 이미 애니메이션이 초기화되었다면 종료
      if (animationsRef.current) {
        return;
      }

      // 모든 모델 ref가 설정되었는지 확인
      if (chickenRef.current && colosseumRef.current && agoraRef.current && bookRef.current) {
        animationsRef.current = LandingDescriptionModelAnimation(modelRefs);

        // 타임아웃이 있었다면 정리
        if (animationInitTimeoutRef.current) {
          clearTimeout(animationInitTimeoutRef.current);
          animationInitTimeoutRef.current = null;
        }
      } else {
        // 모델이 아직 준비되지 않았다면 100ms 후 다시 시도
        animationInitTimeoutRef.current = setTimeout(tryInitializeAnimation, 100);
      }
    }

    tryInitializeAnimation();

    // 컴포넌트 언마운트 시 타임아웃 정리
    return () => {
      if (animationInitTimeoutRef.current) {
        clearTimeout(animationInitTimeoutRef.current);
      }

      if (animationsRef.current) {
        animationsRef.current.cleanup();
      }
    };
  }, []);

  useEffect(() => {
    let timeoutId;

    if (currentSection !== 2) {
      timeoutId = setTimeout(() => {
        setIsActive(false);
      }, 500);
    } else {
      setIsActive(true);
    }

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [currentSection]);

  return (
    <Container
      id="LandingDescriptionCanvasContainer"
      style={{
        pointerEvents: isActive ? 'auto' : 'none',
        visibility: isActive ? 'visible' : 'hidden',
      }}
    >
      <Canvas
        ref={canvasRef}
        id="LandingDescriptionCanvas"
        frameloop={isActive ? 'always' : 'demand'}
        gl={{
          powerPreference: isActive ? 'high-performance' : 'low-power',
          antialias: isActive, // 활성 상태에서만 안티앨리어싱
          stencil: false,
          depth: false,
        }}
        dpr={isActive ? [1, 2] : 1} // 비활성 상태에서는 낮은 해상도
        style={{
          position: 'absolute',
          top: '0',
          left: '0',
          width: '100%',
          height: '100%',
        }}
        // onCreated={(state) => {
        //   // 초기 설정 - 비활성이면 수동 렌더링 모드로 시작
        //   if (!isActive) {
        //     state.gl.setPixelRatio(1);
        //     state.setFrameloop('demand');
        //   }
        // }}
      >
        {/* <Perf position="top-left" /> */}
        <PerspectiveCamera makeDefault fov={25} position={[0, 0, 15]} near={0.1} far={1000} />

        {/* 비활성 상태에서는 조명 강도 낮춤 */}
        <ambientLight intensity={isActive ? 10 : 5} color="#f7f1e3" />
        <pointLight
          intensity={isActive ? 1.5 : 0.5}
          color="white"
          distance={20}
          decay={2}
          position={[5, 10, 5]}
        />

        {/* 모델 컴포넌트에 활성 상태 전달 */}
        <Book ref={bookRef} isActive={isActive} />
        <Chicken ref={chickenRef} isActive={isActive} />
        <Colosseum ref={colosseumRef} isActive={isActive} />
        <Agora ref={agoraRef} isActive={isActive} />
      </Canvas>
      <DescriptionWrapper id="LandingDescriptionWrapper">
        <DescriptionText id="LandingDescriptionText"></DescriptionText>
      </DescriptionWrapper>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  z-index: 10003;
`;

const DescriptionText = styled.div`
  justify-content: center;
  font-size: 2vw;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.black};
  border-radius: 10px;
  padding: 10px 20px;
  margin-bottom: 2vh;
`;

const DescriptionWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  opacity: 0;
  justify-content: center;
  align-items: end;
  z-index: 1000;
`;

export default LandingDescriptionCanvas;
