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
  // color: 'white',
  // transparent: true,
  // emissive: 'black',
  // reflectivity: 0.23,
  // opacity: 1,
  // roughness: 0,
  // transmission: 0.5,
  // thickness: 0.5,
  // metalness: 0.8,
  // clearcoat: 1,
  // clearcoatRoughness: 1,
  // anisotropy: 1,
  color: '#f8f5ed',
  opacity: 0.95,
  transparent: true,
});

const BookSDiv = forwardRef(function BookSDiv(props, ref) {
  const { scene, animations } = useGLTF('./models/bookSDiv.glb', true);

  useImperativeHandle(ref, () => scene);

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
    <Float speed={2} rotationIntensity={3} floatIntensity={0} floatingRange={[-0.05, 0.05]}>
      <primitive
        object={scene}
        position={[0, -1.5, 0]}
        scale={[2, 2, 2]}
        rotation={[-0.5, -0.2, 0]}
        {...props}
      />
    </Float>
  );
});

useGLTF.preload('./models/bookSDiv.glb');

export default BookSDiv;
