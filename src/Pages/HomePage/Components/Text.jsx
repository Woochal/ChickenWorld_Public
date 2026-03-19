import React, { useEffect, useRef } from 'react';
import { Center, Float, Text3D, useMatcapTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import styled, { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

// GSAP 플러그인 등록을 import 이후에 바로 해주어야 합니다
gsap.registerPlugin(ScrollTrigger, useGSAP);

const Text = () => {
  const [matcapTexture] = useMatcapTexture('28292A_D3DAE5_A3ACB8_818183');
  const ref = useRef();
  const theme = useTheme();
  const { width: w, height: h } = useThree((state) => state.viewport);

  useEffect(() => {
    if (ref.current) {
      // 텍스트의 경계 상자(bounding box)를 계산
      ref.current.geometry.computeBoundingBox();
      const boundingBox = ref.current.geometry.boundingBox;

      // 중심점 계산
      const center = {
        x: (boundingBox.max.x + boundingBox.min.x) / 2,
        y: (boundingBox.max.y + boundingBox.min.y) / 2,
        z: (boundingBox.max.z + boundingBox.min.z) / 2,
      };

      // geometry를 중심으로 이동
      ref.current.geometry.translate(-center.x, -center.y, -center.z);

      // geometry 업데이트 필요
      ref.current.geometry.computeBoundingBox();
    }
  }, []);

  useGSAP(() => {
    gsap.to(ref.current.position, {
      // .position을 명시적으로 지정
      // y: -1,
      duration: 1,
      // scale: 2,
      // scrollTrigger: {
      //     trigger: "#scroll-trigger",
      //     start: 'top center',
      //     end: 'top 0%',
      //     scrub: true,
      // },
    });
    gsap.fromTo(
      ref.current.scale,
      {
        // .position을 명시적으로 지정
        x: 0,
        y: 0,
        z: 0,
      },
      {
        x: 1,
        y: 1,
        z: 1,
        duration: 1,
        ease: 'power2.inOut',
      }
    );
  }, []);

  return (
    <>
      <group>
        {/* <Center 
                    // scale={[1, 1, 1]}
                > */}
        <Physics gravity={10}>
          {/* <Float speed={1}> */}
          <Text3D
            center
            position={[0, 0, 0]}
            scale={[1, 1, 1]}
            ref={ref}
            // size={w / 9}
            maxWidth={[-w / 5, -h * 2, 3]}
            font={'fonts/CRBold.json'}
            curveSegments={24}
            bevelSegments={3}
            bevelEnabled
            bevelSize={0.08}
            bevelThickness={0.03}
            height={0.2}
            lineHeight={0.9}
            // letterSpacing={0.3}
          >
            {`CHICKEN WORLD`}
            <meshMatcapMaterial
              color={theme.color.main}
              // color="white"
              // matcap={matcapTexture}
            />
          </Text3D>
          <Text3D
            center
            position={[0, -2, 0]}
            scale={[1, 1, 1]}
            ref={ref}
            // size={w / 9}
            maxWidth={[-w / 5, -h * 2, 3]}
            font={'fonts/CRBold.json'}
            curveSegments={12}
            bevelSegments={13}
            bevelEnabled
            bevelSize={0.08}
            bevelThickness={0.03}
            height={0.1}
            lineHeight={0.9}
            // letterSpacing={0.3}
          >
            {`CHICKEN WORLD`}
            <meshMatcapMaterial
              color={theme.color.main}
              // color="white"
              // matcap={matcapTexture}
            />
          </Text3D>
          {/* </Float> */}
        </Physics>
        {/* </Center> */}
      </group>
    </>
  );
};

// ScrollTrigger를 위한 div는 별도의 컴포넌트나 부모 컴포넌트에 배치
export const ScrollTriggerDiv = styled.div`
  height: 100vh;
  position: absolute;
  width: 100%;
  top: 0;
  left: 0;
  pointer-events: none;
`;

export default Text;
