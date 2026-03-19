import { OrbitControls } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { Selection, Select, EffectComposer, Outline } from '@react-three/postprocessing';
import Book from './Book';
import styled, { useTheme } from 'styled-components';
import * as THREE from 'three';
import { useRef, useState, useEffect } from 'react';

const ModelCanvas = () => {
  const theme = useTheme();
  const bookRef = useRef();
  const [shouldRender, setShouldRender] = useState(true);

  // 애니메이션 완료 후 렌더링 중지
  useEffect(() => {
    const timer = setTimeout(() => {
      setShouldRender(false);
      console.log('Rendering paused');
    }, 4000); // 3초 후 렌더링 중지

    return () => clearTimeout(timer);
  }, []);

  return (
    <Container>
      <Canvas
        style={{ width: '100%', height: '100vh', maxHeight: '1080px', minHeight: '700px' }}
        gl={{ outputEncoding: THREE.sRGBEncoding }}
        frameloop={shouldRender ? 'always' : 'demand'} // 렌더링 모드 제어
      >
        <OrbitControls enableZoom={false} enablePan={false} enableRotate={false} />
        <ambientLight intensity={8} color="#f7f1e3" />
        <color attach="background" args={[theme.color.sub2]} />

        <Selection>
          <EffectComposer>
            <Outline
              edgeStrength={3}
              edgeThickness={1}
              visibleEdgeColor={0xffffff}
              hiddenEdgeColor={0x22090a}
            />
          </EffectComposer>
          <Select>
            <Book position={[0, -0.7, 0]} ref={bookRef} />
          </Select>
        </Selection>
      </Canvas>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  /* height: calc(100vh - 70px); */
  height: 100vh;
  min-height: 700px;
  background-color: ${(props) => props.theme.color.sub2};
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

export default ModelCanvas;
