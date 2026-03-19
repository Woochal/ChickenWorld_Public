import React, { useRef } from 'react';
import styled, { useTheme } from 'styled-components';
import { LandingFooterAnimation } from '../animations';
import { useGSAP } from '@gsap/react';
import { useState, useEffect } from 'react';
import SDiv from '../../../components/common/SDiv';
import { Canvas, useFrame } from '@react-three/fiber';
import {
  PerspectiveCamera,
  Cylinder,
  Points,
  PointMaterial,
  MeshDistortMaterial,
  GradientTexture,
  Sphere,
  useTexture,
  MeshWobbleMaterial,
} from '@react-three/drei';
import { Bloom, EffectComposer } from '@react-three/postprocessing';
import PortalImage from '../../../assets/images/portal.png';
import { useNavigate } from 'react-router-dom';
import * as THREE from 'three';

// 포탈 중앙 효과 컴포넌트 수정
function PortalCore() {
  const materialRef = useRef();
  const coreRef = useRef();

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.distort = Math.sin(state.clock.elapsedTime * 0.8) * 0.3 + 0.5;
    }
    // if (coreRef.current) {
    //   coreRef.current.rotation.z += 0.01; // 회전 속도 증가
    // }
  });

  return (
    <Cylinder ref={coreRef} args={[0.8, 0.8, 0.1, 64]} rotation={[Math.PI / 2, 0, 0]}>
      <MeshDistortMaterial
        ref={materialRef}
        color="#ffffff"
        speed={6}
        distort={2}
        radius={1}
        metalness={0.9}
        roughness={0.1}
        emissive="#c3981a"
        emissiveIntensity={5.5}
      >
        <GradientTexture
          stops={[0, 0.2, 0.6, 1]}
          colors={['#c3981a', '#8a2be2', '#bf00ff', '#ffffff']}
        />
      </MeshDistortMaterial>
    </Cylinder>
  );
}

// 소용돌이 파티클 효과
function PortalParticles() {
  const pointsRef = useRef();
  const count = 3000; // 더 많은 파티클

  const positions = React.useMemo(() => {
    const positions = new Float32Array(count * 3);

    // 나선형 패턴으로 파티클 배치
    for (let i = 0; i < count; i++) {
      const spiralAngle = i * 0.01;
      const radius = 0.3 + spiralAngle * 0.03;
      positions[i * 3] = Math.cos(spiralAngle * Math.PI * 2) * radius;
      positions[i * 3 + 1] = Math.sin(spiralAngle * Math.PI * 2) * radius;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 0.3;
    }
    return positions;
  }, [count]);

  // 파티클 색상을 나타내는 배열 생성
  const colors = React.useMemo(() => {
    const colors = new Float32Array(count * 3);
    const color1 = new THREE.Color('#c3981a');
    const color2 = new THREE.Color('#bf00ff');
    const color3 = new THREE.Color('#ffffff');

    for (let i = 0; i < count; i++) {
      const mixFactor = Math.random();
      let finalColor;

      if (mixFactor < 0.33) {
        finalColor = color1;
      } else if (mixFactor < 0.66) {
        finalColor = color2;
      } else {
        finalColor = color3;
      }

      colors[i * 3] = finalColor.r;
      colors[i * 3 + 1] = finalColor.g;
      colors[i * 3 + 2] = finalColor.b;
    }
    return colors;
  }, [count]);

  useFrame((state) => {
    if (pointsRef.current) {
      const positions = pointsRef.current.geometry.attributes.position.array;
      const time = state.clock.getElapsedTime();

      for (let i = 0; i < count; i++) {
        const i3 = i * 3;
        const x = positions[i3];
        const y = positions[i3 + 1];

        // 소용돌이 효과 조정
        const angle = Math.atan2(y, x) + 0.02; // 회전 속도
        const dist = Math.sqrt(x * x + y * y);
        const newDist = dist - 0.005; // 중심으로 이동 속도

        if (newDist < 0.3) {
          // 중심에 도달하면 다시 바깥으로
          const newAngle = i * 0.01; // 나선형으로 재배치
          const newRadius = 1.5 + Math.random() * 0.5;
          positions[i3] = Math.cos(newAngle * Math.PI * 2) * newRadius;
          positions[i3 + 1] = Math.sin(newAngle * Math.PI * 2) * newRadius;
          // Z축 약간 랜덤하게
          positions[i3 + 2] = (Math.random() - 0.5) * 0.3;
        } else {
          // 위치 업데이트
          positions[i3] = Math.cos(angle) * newDist;
          positions[i3 + 1] = Math.sin(angle) * newDist;
          // Z축 진동 추가
          positions[i3 + 2] = positions[i3 + 2] + Math.sin(time * 2 + i) * 0.002;
        }
      }
      pointsRef.current.geometry.attributes.position.needsUpdate = true;
    }
  });

  return (
    <Points ref={pointsRef} positions={positions} colors={colors}>
      <PointMaterial
        vertexColors
        transparent
        size={0.04}
        sizeAttenuation={true}
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

// 포그 효과 (깊이감)
function PortalFog() {
  return <fog attach="fog" color="#000" near={3} far={10} />;
}

// 포탈 전체 컴포넌트 업데이트
function PortalEffect() {
  return (
    <>
      <PortalCore />
      <PortalParticles />
      <PortalFog />
      <ambientLight intensity={0.3} />
      <pointLight position={[0, 0, 2]} intensity={3} color="#5d00ff" />
      <EffectComposer>
        <Bloom luminanceThreshold={0.1} luminanceSmoothing={0.9} height={400} intensity={2} />
      </EffectComposer>
    </>
  );
}

const LandingFooter = ({ currentSection }) => {
  const theme = useTheme();
  const navigate = useNavigate();
  const [isActive, setIsActive] = useState(false);

  useGSAP(() => {
    const animations = LandingFooterAnimation();

    return () => {
      if (animations) {
        animations.cleanup();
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
    <Container>
      <CanvasWrapper id="LandingFooterCanvasWrapper">
        <Canvas
          // frameloop={isActive ? 'always' : 'demand'}
          frameloop="always"
          style={{
            width: '12%',
            height: '39%',
            backgroundColor: '#111428',
            marginTop: '12%',
          }}
        >
          <PerspectiveCamera makeDefault fov={25} position={[0, 0, 5]} near={0.1} far={1000} />
          <PortalEffect />
        </Canvas>
      </CanvasWrapper>
      <PortalImg id="LandingFooterPortalImg" src={PortalImage} />
      <ButtonDiv id="LandingFooterButtonDiv">
        <SDiv
          width="100%"
          height="100%"
          innerHeight="85%"
          backgroundColor={theme.color.main_bright}
          shadowColor={theme.color.main_dark}
          textColor={theme.color.white}
          textSize="2vw"
          outline="2.5px"
          boxShadowOffset="5px"
          style={{ overflow: 'hidden', cursor: 'pointer', zIndex: 2 }}
          onClick={() => {
            navigate('/login');
          }}
        >
          <FrontTextDivTop>치킨월드 입국하기</FrontTextDivTop>
        </SDiv>
      </ButtonDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  gap: 4vh;
  justify-content: center;
  align-items: center;
  /* background-color: ${(props) => props.theme.color.sub3}; */
  z-index: 1;
  /* border: 1px solid red; */
`;

const CanvasWrapper = styled.div`
  width: 100%;
  min-width: 1000px;
  height: 56vw;
  min-height: 560px;
  position: fixed;
  justify-content: center;
  bottom: -10%;
  /* border: 1px solid blue; */

  @media screen and (max-width: 768px) {
    bottom: 0;
  }
`;

const PortalImg = styled.img`
  width: 100%;
  min-width: 1000px;
  /* height: 80%; */
  object-fit: cover;
  position: fixed;
  /* top: 10%; */
  bottom: -10%;
  z-index: 1;
  /* border: 1px solid red; */

  @media screen and (max-width: 768px) {
    // 모바일 화면 기준
    bottom: 0;
  }
`;

const ButtonDiv = styled.div`
  width: 20vw;
  min-width: 200px;
  height: 10vh;
  position: fixed;
  bottom: 10%;
  z-index: 2;
  display: flex;
  justify-content: center;
  align-items: center;
  opacity: 0;
`;
const FrontTextDivTop = styled.div`
  display: flex;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(20px, 2vw, 3vw);
  overflow: hidden;
  /* border: 1px solid red; */
`;
export default LandingFooter;
