import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { forwardRef } from 'react';
import { Float } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
// import { useLocation } from "react-router-dom";

// 전역 공간에서 재질 정의
const bookMaterial = new THREE.MeshMatcapMaterial({
  color: '#f8f5ed',
  opacity: 0.95,
  transparent: true,
});

const Book = forwardRef(function Book({ isActive, ...props }, ref) {
  const { scene, animations } = useGLTF('/models/book3.glb', true);

  useImperativeHandle(ref, () => ({
    position: scene.position,
    rotation: scene.rotation,
    scale: scene.scale,
  }));

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.frustumCulled = true;
        child.material = bookMaterial; // 재사용 재질 적용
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
      rotationIntensity={1}
      floatIntensity={0}
      floatingRange={[-0.05, 0.05]}
    >
      <primitive
        object={scene}
        position={[3.8, -2.2, 0]}
        scale={[1.6, 1.6, 1.6]}
        rotation={[-1, -0.5, -0.5]}
        {...props}
      />
    </Float>
  );
});

useGLTF.preload('/models/book3.glb');

export default Book;
