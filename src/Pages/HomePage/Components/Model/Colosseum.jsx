import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { forwardRef } from 'react';
import { Float } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
// import { useLocation } from "react-router-dom";

// 전역 공간에서 재질 정의
const colosseumMaterial = new THREE.MeshPhysicalMaterial({
  color: 'white',
  transparent: true,
  emissive: 'black',
  reflectivity: 0.23,
  opacity: 1,
  roughness: 0,
  transmission: 0.5,
  thickness: 0.5,
  metalness: 0.7,
  clearcoat: 1,
  clearcoatRoughness: 1,
  anisotropy: 1,
});

const Colosseum = forwardRef(function Colosseum({ isActive, ...props }, ref) {
  const { scene, animations } = useGLTF('/models/colosseum_decimated_draco.glb', true);

  useImperativeHandle(ref, () => ({
    position: scene.position,
    rotation: scene.rotation,
    scale: scene.scale,
  }));

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material = colosseumMaterial;
      }
    });
    return () => {
      scene.traverse((child) => {
        if (child.geometry) {
          child.geometry.dispose();
        }
        if (child.material) {
          if (Array.isArray(child.material)) {
            child.material.forEach((material) => material.dispose());
          } else {
            child.material.dispose();
          }
        }
      });
    };
  }, [scene]);

  return (
    <Float
      speed={isActive ? 1 : 0}
      rotationIntensity={2}
      floatIntensity={1}
      floatingRange={[0, 0.1]}
    >
      <primitive
        object={scene}
        position={[-3.5, 1.5, 0]}
        scale={[0.006, 0.006, 0.006]}
        rotation={[0.5, 0, 0]}
        {...props}
      />
    </Float>
  );
});

useGLTF.preload('/models/colosseum_decimated_draco.glb');

export default Colosseum;
