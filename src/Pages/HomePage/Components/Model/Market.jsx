import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { forwardRef } from 'react';
import { Float } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
// import { useLocation } from "react-router-dom";

const Market = forwardRef(function Market(props, ref) {
  const { scene, animations } = useGLTF('/models/market.glb');

  useImperativeHandle(ref, () => scene);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material = new THREE.MeshMatcapMaterial({ color: 'white' });
      }
    });
  }, [scene]);

  return (
    <Float
      speed={1} // Animation speed, defaults to 1
      rotationIntensity={2} // XYZ rotation intensity, defaults to 1
      floatIntensity={1} // Up/down float intensity, works like a multiplier with floatingRange,defaults to 1
      floatingRange={[-0.1, 0.1]} // Range of y-axis values the object will float within, defaults to [-0.1,0.1]
    >
      <primitive
        object={scene}
        position={[-2.5, -2, 0]}
        scale={[0.5, 0.5, 0.5]}
        rotation={[0, 3.5, 0]}
        {...props}
      />
    </Float>
  );
});

export default Market;
