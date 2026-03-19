import { useGLTF, useAnimations } from '@react-three/drei';
import { useFrame } from '@react-three/fiber';
import { useEffect, useImperativeHandle, useRef, useState } from 'react';
import * as THREE from 'three';
import { forwardRef } from 'react';
import { Float, MeshTransmissionMaterial } from '@react-three/drei';
import { useThree } from '@react-three/fiber';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
// import { useLocation } from "react-router-dom";

// 전역 공간에서 재질 정의
const chickenMaterial = new THREE.MeshPhysicalMaterial({
  color: 'white',
  transparent: true,
  emissive: 'black',
  reflectivity: 0.23,
  opacity: 1,
  roughness: 0,
  transmission: 0.5,
  thickness: 0.5,
  metalness: 0.8,
  clearcoat: 1,
  clearcoatRoughness: 1,
  anisotropy: 1,
});

const Chicken = forwardRef(function Chicken({ isActive, ...props }, ref) {
  const { scene, animations } = useGLTF('/models/chicken.glb', true);

  useImperativeHandle(ref, () => ({
    position: scene.position,
    rotation: scene.rotation,
    scale: scene.scale,
  }));

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material = chickenMaterial;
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
      floatingRange={[-0.1, 0.1]}
    >
      <primitive
        object={scene}
        position={[-1, -1, 2]}
        scale={[1.2, 1.2, 1.2]}
        rotation={[0.8, 5.5, 0]}
        className="chicken-model"
        {...props}
      />
    </Float>
  );
});

useGLTF.preload('/models/chicken.glb');

export default Chicken;
