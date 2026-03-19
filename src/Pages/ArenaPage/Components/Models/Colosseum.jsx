import { useGLTF, useAnimations, useMatcapTexture } from '@react-three/drei';
import { useEffect, useImperativeHandle, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import { forwardRef } from 'react';
import { Float } from '@react-three/drei';
import gsap from 'gsap';
import { useRecoilValue } from 'recoil';
import { enterArena } from '../../../../Atom/ArenaAtom';
const matcapTexture = new THREE.TextureLoader().load('/textures/matcap_rock4.png');

const colosseumMaterial = new THREE.MeshMatcapMaterial({
  matcap: matcapTexture,
  transparent: true,
  opacity: 0.98,
  flatShading: true,
  side: THREE.DoubleSide,
});

const Colosseum = forwardRef(function Colosseum(props, ref) {
  const { scene, animations } = useGLTF('/models/colosseum_arena.glb', true);
  const { actions } = useAnimations(animations, scene);
  const { onAnimationComplete } = props;
  const enterArenaValue = useRecoilValue(enterArena);
  useImperativeHandle(ref, () => scene);

  // completeOptimization 함수를 useCallback으로 컴포넌트 레벨에서 정의하여
  // 모든 useEffect에서 접근 가능하도록 함
  const completeOptimization = useCallback(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        // 마지막 상태로 행렬 업데이트 후 자동 업데이트 중지
        child.updateMatrix();
        child.matrixAutoUpdate = false;
      }
    });
    // 씬 자체의 자동 행렬 업데이트 중지
    scene.matrixAutoUpdate = false;
    scene.updateMatrix();

    // 필요 시 부모 컴포넌트에 애니메이션 완료 알림
    if (onAnimationComplete) onAnimationComplete(true);
  }, [scene, onAnimationComplete]);

  useEffect(() => {
    scene.traverse((child) => {
      if (child.isMesh) {
        child.frustumCulled = true;
        // MatCap 재질 적용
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

  useEffect(() => {
    // 애니메이션 타임라인 생성
    const timelines = {
      position: {
        x: gsap.timeline(),
        y: gsap.timeline(),
        z: gsap.timeline(),
      },
      rotation: {
        y: gsap.timeline(),
        z: gsap.timeline(),
      },
    };

    // 위치 애니메이션
    timelines.position.z.to(scene.position, {
      z: 0,
      duration: 3,
      ease: 'power1.out',
    });
    timelines.position.y.to(scene.position, {
      y: -3.02,
      duration: 2,
      delay: 0.1,
      ease: 'power1.out',
    });

    // // 회전 애니메이션
    // timelines.rotation.y
    //   .to(scene.rotation, {
    //     y: 1,
    //     duration: 2,
    //     ease: "power1.out",
    //   })

    // 모델 애니메이션 설정
    if (actions['Scene']) {
      // 몇 초의 딜레이 이후에 애니메이션 실행
      gsap.delayedCall(0.1, () => {
        actions['Scene'].play();

        // 애니메이션이 끝난 후 중지시키기
        actions['Scene'].setLoop(THREE.LoopOnce);
        actions['Scene'].clampWhenFinished = true;
        actions['Scene'].reset();
      });

      // 애니메이션 속도 변경
      gsap.to(actions['Scene'], {
        effectiveTimeScale: 0.5,
        delay: 0,
        duration: 0.5,
        onUpdate: () => {
          actions['Scene'].setEffectiveTimeScale(actions['Scene'].effectiveTimeScale);
        },
      });

      gsap.to(actions['Scene'], {
        effectiveTimeScale: 2,
        delay: 1,
        duration: 1,
        onUpdate: () => {
          actions['Scene'].setEffectiveTimeScale(actions['Scene'].effectiveTimeScale);
        },
        onComplete: () => {
          // 애니메이션이 완료된 후 최적화 적용
          setTimeout(() => {
            completeOptimization();
          }, 500); // 마지막 애니메이션이 완전히 끝날 시간
        },
      });
    }

    return () => {
      // 언마운트 시 타임라인에 남은 애니메이션 삭제
      Object.values(timelines).forEach((axisTimelines) => {
        Object.values(axisTimelines).forEach((timeline) => timeline.kill());
      });
    };
  }, [actions, scene, completeOptimization]);

  // useEffect(() => {
  //   if(enterArenaValue) {
  //   onAnimationComplete(false);
  //   const timelines = {
  //     position: {
  //       z: gsap.timeline(),
  //       y: gsap.timeline(),
  //     },
  //     rotation: {
  //       x: gsap.timeline(),
  //     }
  //   };
  //   timelines.position.z.to(scene.position, {
  //     z: 0.5,
  //     duration: 1,
  //     ease: "power1.in",
  //   })
  //   timelines.position.y.to(scene.position, {
  //     y: -1.3,
  //     duration: 1,
  //     ease: "power1.in",

  //   })
  //   timelines.rotation.x.to(scene.rotation, {
  //     x: -0.35,
  //     duration: 1,
  //     ease: "power1.in",
  //     onComplete: () => {
  //     }
  //   })
  //   }
  // }, [enterArenaValue]);

  return (
    <primitive
      object={scene}
      position={[0, -3.52, 1]}
      scale={[0.0248, 0.0248, 0.0248]}
      rotation={[-0.543, 0.3, 0]}
      {...props}
    />
  );
});

useGLTF.preload('/models/colosseum_arena.glb');

export default Colosseum;
