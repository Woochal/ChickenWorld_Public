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
const cloudMaterial = new THREE.MeshPhysicalMaterial({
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

const Cloud = forwardRef(function Cloud(props, ref) {
  const { scene, animations } = useGLTF('/models/cloud.glb', true);

  useImperativeHandle(ref, () => scene);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.material = cloudMaterial;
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

  useEffect(() => {
    const positionTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#section2',
        start: 'top top',
        end: '+=1300',
        scrub: true,
        markers: true,
      },
    });

    const scaleTimeline = gsap.timeline({
      scrollTrigger: {
        trigger: '#section2',
        start: 'top top',
        end: '+=1600',
        scrub: true,
        markers: true,
      },
    });

    // 타임라인에 애니메이션 추가
    positionTimeline.fromTo(scene.position, { y: 6 }, { y: 1.5, ease: 'power1.out' });

    scaleTimeline.fromTo(
      scene.scale,
      { x: 0.4, y: 0.4, z: 0.4 },
      { x: 0.2, y: 0.2, z: 0.2, ease: 'power1.out' }
    );

    positionTimeline.fromTo(
      scene.position,
      {
        y: 1.5,
      },
      {
        y: 6,
        scrollTrigger: {
          trigger: '#container',
          start: `${document.querySelector('#section1').offsetHeight + 1900} 20%`,
          end: '+=1000',
          scrub: true,
          markers: true,
        },
      }
    );

    // 클린업 함수
    return () => {
      positionTimeline.kill();
      scaleTimeline.kill();
    };
  }, [scene]);

  return (
    <Float
      speed={1} // Animation speed, defaults to 1
      rotationIntensity={1} // XYZ rotation intensity, defaults to 1
      floatIntensity={1} // Up/down float intensity, works like a multiplier with floatingRange,defaults to 1
      floatingRange={[-0.1, 0.1]} // Range of y-axis values the object will float within, defaults to [-0.1,0.1]
    >
      <primitive
        object={scene}
        position={[4, 1.5, 0]}
        scale={[0.2, 0.2, 0.2]}
        rotation={[0.5, 1.8, 0]}
        {...props}
      />
    </Float>
  );
});

useGLTF.preload('/models/cloud.glb');

export default Cloud;
