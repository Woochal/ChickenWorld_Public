import React from 'react';
import { Center, Float, Text3D, useMatcapTexture } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { Physics } from '@react-three/cannon';
import { useRef } from 'react';
import styled, { useTheme } from 'styled-components';

const Text = () => {
  const [matcapTexture] = useMatcapTexture('28292A_D3DAE5_A3ACB8_818183');
  const ref = useRef();
  const theme = useTheme();
  const { width: w, height: h } = useThree((state) => state.viewport);

  return (
    <>
      <Center scale={[0.9, 1, 1]}>
        <Physics gravity={10}>
          {/* <Float speed={1}> */}
          <Text3D
            position={[-7, 0, -10]}
            scale={[1, 1, 1]}
            ref={ref}
            size={w / 9}
            maxWidth={[-w / 5, -h * 2, 3]}
            font={'fonts/CRBold.json'}
            // font={"fonts/CRBlack.json"}
            // font={"fonts/Pretendard_Bold.json"}
            // font={"fonts/gt.json"}
            curveSegments={24}
            brevelSegments={1}
            bevelEnabled
            bevelSize={0.08}
            bevelThickness={0.03}
            height={1}
            lineHeight={0.9}
            letterSpacing={0.3}
          >
            {`치킨월드`}
            <meshMatcapMaterial
              color={theme.color.white}
              // color="white"
              // matcap={matcapTexture}
            />
          </Text3D>
          {/* </Float> */}
        </Physics>
      </Center>
    </>
  );
};

export default Text;
