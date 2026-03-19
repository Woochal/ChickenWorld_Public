import Colosseum from '../Models/Colosseum';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import styled from 'styled-components';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { useState } from 'react';
import Signage from '../../../../assets/images/signage.png';

const Background = () => {
  const [animationComplete, setAnimationComplete] = useState(false);

  useGSAP(() => {
    gsap.killTweensOf('#ArenaColosseum'); // 모든 기존 애니메이션 취소
    gsap.fromTo(
      '#ArenaColosseum',
      {
        y: 3000,
      },
      {
        y: 0,
        duration: 1,
        delay: 0.5,
        onComplete: () => {
          setTimeout(() => {
            setAnimationComplete(true);
          }, 2000);
        },
      }
    );
  }, []);

  return (
    <Container>
      <BackgroundFilter />
      <Canvas
        id="ArenaColosseum"
        style={{
          width: '100%',
          height: '100%',
          zIndex: 1,
        }}
        frameloop={animationComplete ? 'demand' : 'always'}
      >
        <PerspectiveCamera makeDefault fov={75} position={[0, 0, 7]} near={0.01} far={1000} />
        <ambientLight intensity={10} color="#000000" />
        <Colosseum onAnimationComplete={() => setAnimationComplete(true)} />
      </Canvas>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  background-color: #000000;
`;

const BackgroundFilter = styled.div`
  width: 100%;
  height: 100%;
  background-color: #000000;
  position: fixed;
  top: 0;
  left: 0;
  opacity: 0.6;
  z-index: 2;
`;

const SignageDiv = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  display: flex;
  justify-content: center;
  align-items: start;
  z-index: 3;
  pointer-events: none;
`;

const SignageImage = styled.img`
  width: 6vw;
  min-width: 100px;
  object-fit: cover;
  margin-top: 7vh;
  opacity: 0;
`;

const TextDiv = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  justify-content: center;
  align-items: end;
  padding-bottom: 10vh;
  z-index: 3;
  font-size: clamp(80px, 6vw, 10vw);
  font-family: 'CookieRun-Black';
  letter-spacing: -1vh;
  color: ${(props) => props.theme.color.white};
  pointer-events: none;
`;
export default Background;
