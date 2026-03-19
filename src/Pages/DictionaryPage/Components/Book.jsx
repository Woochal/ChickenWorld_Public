import { useGLTF, useAnimations } from '@react-three/drei';
import { useEffect, useImperativeHandle } from 'react';
import gsap from 'gsap';
import * as THREE from 'three';
import { forwardRef } from 'react';
// import { useLocation } from "react-router-dom";

const Book = forwardRef(function Book(props, ref) {
  const { scene, animations } = useGLTF('/models/book3_scene8.glb');
  const { actions } = useAnimations(animations, scene);

  // console.log(actions);

  const resetModel = () => {
    scene.position.set(-0.8, 4.8, -3);
    scene.rotation.set(Math.PI / 2, 0, -Math.PI / 2);
  };

  useImperativeHandle(ref, () => scene);

  useEffect(() => {
    resetModel();

    // 모델 초기 방향 설정
    scene.position.x = -0.8;
    scene.position.y = 4.8;
    scene.position.z = -3;
    scene.rotation.x = Math.PI / 2;
    scene.rotation.z = -Math.PI / 2;
    const initialRY = scene.rotation.y;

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

    // X축 이동 애니메이션
    timelines.position.x.to(scene.position, {
      x: 0,
      delay: 1.3,
      duration: 1,
      ease: 'power1.out',
    });

    // Y축 이동 애니메이션
    timelines.position.y.to(scene.position, {
      y: -0.1,
      duration: 0.3,
      ease: 'power1.out',
    });

    // Z축 이동 애니메이션 - baseScale로 조정된 값 사용
    timelines.position.z
      .to(scene.position, {
        z: 2,
        duration: 0.5,
        ease: 'power1.out',
      })
      .to(scene.position, {
        z: 2.5,
        duration: 1,
        ease: 'power1.out',
      })
      .to(scene.position, {
        z: 1.5,
        duration: 0.8,
        ease: 'power1.inOut',
      })
      .to(scene.position, {
        z: 3.35,
        duration: 0.2,
        ease: 'power1.inOut',
      });

    // 회전 애니메이션
    timelines.rotation.y
      .to(scene.rotation, {
        y: initialRY - Math.PI / 8,
        duration: 2,
        ease: 'power1.out',
      })
      .to(
        scene.rotation,
        {
          y: initialRY,
          duration: 0.8,
          ease: 'power1.inOut',
        },
        '-=0.5'
      );

    timelines.rotation.z
      .to(scene.rotation, {
        z: scene.rotation.z + Math.PI / 2,
        duration: 0.35,
        ease: 'power1.in',
      })
      .to(
        scene.rotation,
        {
          z: scene.rotation.z + Math.PI / 1.5,
          duration: 2,
        },
        '-=0.05'
      )
      .to(
        scene.rotation,
        {
          z: scene.rotation.z + Math.PI / 2,
          duration: 1,
          ease: 'power1.inOut',
        },
        '-=1'
      );

    // 책 모델 애니메이션 설정
    if (actions['Scene']) {
      // 몇 초의 딜레이 이후에 애니메이션 실행
      gsap.delayedCall(0.9, () => {
        actions['Scene'].play();

        // 애니메이션이 끝난 후 중지시키기 (반복 없이 한 번만 재생)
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
      });
    }

    return () => {
      // 언마운트 시 타임라인에 남은 애니메이션 삭제
      Object.values(timelines).forEach((axisTimelines) => {
        Object.values(axisTimelines).forEach((timeline) => timeline.kill());
      });
    };
  }, [actions, scene]);

  return (
    <group ref={ref}>
      <primitive object={scene} {...props} />
    </group>
  );
});

export default Book;
