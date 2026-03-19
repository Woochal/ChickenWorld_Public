// LandingLoading의 로직을 담당하는 커스텀 훅. LandingLoading은 UI 만 담당하게 함

import { useEffect, useState } from 'react';
import Matter from 'matter-js';
import {
  ENGINE_CONFIG,
  BOUNDARY_CONFIG,
  CHICKEN_CONFIG,
  TEXT_CONFIG,
  EXPLOSION_CONFIG,
} from '../Constants/loadingConfig';
import chickenSvg from '../../../assets/images/chicken_like_clicked.png';

const { Engine, Render, Runner, World, Bodies, Body, Events } = Matter;

// 화면 경계물체 생성 함수
const createBoundaries = (ctx) => {
  const { engine, screenWidth, screenHeight, floorBodies } = ctx;

  const floor = Bodies.rectangle(
    screenWidth / 2, // 직사각형 중심의 X 좌표
    screenHeight + BOUNDARY_CONFIG.FLOOR_THICKNESS / 2, // 직사각형 중심의 Y 좌표
    screenWidth, // 직사각형 너비
    BOUNDARY_CONFIG.FLOOR_THICKNESS, // 직사각형 높이
    {
      isStatic: true, // 위치 고정
      render: {
        fillStyle: 'transparent', // 바닥 색상
      },
    }
  );

  const leftWall = Bodies.rectangle(
    0,
    (screenHeight + BOUNDARY_CONFIG.WALL_HEIGHT_OFFSET) / 2,
    BOUNDARY_CONFIG.WALL_THICKNESS,
    screenHeight + BOUNDARY_CONFIG.WALL_HEIGHT_OFFSET,
    {
      isStatic: true,
      render: {
        fillStyle: 'transparent',
      },
    }
  );

  const rightWall = Bodies.rectangle(
    screenWidth,
    (screenHeight + BOUNDARY_CONFIG.WALL_HEIGHT_OFFSET) / 2,
    BOUNDARY_CONFIG.WALL_THICKNESS,
    screenHeight + BOUNDARY_CONFIG.WALL_HEIGHT_OFFSET,
    {
      isStatic: true,
      render: {
        fillStyle: 'transparent',
      },
    }
  );

  World.add(engine.world, [floor, leftWall, rightWall]);
  floorBodies.push(floor, leftWall, rightWall);
};

// 치킨 생성 함수
const createChicken = (ctx, isFirst = false) => {
  const { engine, screenWidth, screenHeight, allBodies } = ctx;

  const x = Math.random() * screenWidth;
  const y = isFirst ? -CHICKEN_CONFIG.HEIGHT * 4 : -(screenHeight * 1.5);

  const chicken = Bodies.rectangle(x, y, CHICKEN_CONFIG.WIDTH, CHICKEN_CONFIG.HEIGHT, {
    restitution: CHICKEN_CONFIG.RESTITUTION,
    friction: CHICKEN_CONFIG.FRICTION,
    density: CHICKEN_CONFIG.DENSITY,
    chamfer: {
      radius: [CHICKEN_CONFIG.CHAMFER_RADIUS, CHICKEN_CONFIG.CHAMFER_RADIUS],
    },
    render: {
      fillStyle: CHICKEN_CONFIG.RENDER.FILL_COLOR,
      strokeStyle: CHICKEN_CONFIG.RENDER.STROKE_COLOR,
      lineWidth: CHICKEN_CONFIG.RENDER.STROKE_WIDTH,
      sprite: {
        texture: chickenSvg,
        xScale: CHICKEN_CONFIG.RENDER.SCALE,
        yScale: CHICKEN_CONFIG.RENDER.SCALE,
      },
      showWireframe: true,
    },
  });

  Body.setAngularVelocity(chicken, (Math.random() - 0.5) * CHICKEN_CONFIG.PHYSICS.ROTATION_FORCE);
  World.add(engine.world, chicken);
  allBodies.push(chicken);
};

// 텍스트 생성 함수
const createTextBodies = (ctx) => {
  const { engine, screenHeight, allBodies, textRef, containerRef, theme } = ctx;

  if (!textRef.current || !containerRef.current) return;

  const text = textRef.current;
  const container = containerRef.current;

  // 텍스트 내용과 위치 정보 가져오기
  const textContent = TEXT_CONFIG.CONTENT;
  const textRect = text.getBoundingClientRect();

  // 텍스트를 문자 단위로 분리
  const chars = textContent.split('');
  const charBodies = [];

  // 기존 텍스트 숨기기
  text.style.opacity = 0;

  // 전체 텍스트 너비 계산 (띄어쓰기 포함)
  const totalWidth = textRect.width;

  // 문자당 너비 계산 (띄어쓰기 제외)
  const charWidth = totalWidth / chars.length;
  const charHeight = textRect.height * TEXT_CONFIG.CHAR_HEIGHT_FACTOR;

  // 현재 위치 추적
  let currentX = textRect.left;

  // 각 문자에 대한 물리 객체 생성
  chars.forEach((char) => {
    // 띄어쓰기인 경우 물리 객체를 생성하지 않고 위치만 이동
    if (char === ' ') {
      currentX += charWidth;
      return;
    }

    // 문자 요소 생성
    const charSpan = document.createElement('span');
    charSpan.className = 'char_loading';
    charSpan.textContent = char;
    charSpan.style.position = TEXT_CONFIG.POSITION;
    charSpan.style.fontSize = TEXT_CONFIG.FONT_SIZE;
    charSpan.style.color = theme.color[TEXT_CONFIG.COLOR]; // 텍스트 색상
    charSpan.style.fontWeight = TEXT_CONFIG.FONT_WEIGHT;
    charSpan.style.fontFamily = TEXT_CONFIG.FONT_FAMILY;
    container.appendChild(charSpan);

    // 문자 위치 계산
    const x = currentX + charWidth;
    const y = -screenHeight * TEXT_CONFIG.Y_OFFSET_FACTOR;

    // 다음 문자 위치 업데이트
    currentX += charWidth;

    // 문자 요소 초기 위치 설정
    charSpan.style.left = `${x}px`;
    charSpan.style.top = `${y}px`;

    // 문자에 대한 물리 객체 생성
    const body = Bodies.rectangle(x, y, charWidth, charHeight, {
      restitution: TEXT_CONFIG.BODY.RESTITUTION,
      friction: TEXT_CONFIG.BODY.FRICTION,
      frictionAir: TEXT_CONFIG.BODY.FRICTION_AIR,
      render: TEXT_CONFIG.BODY.RENDER,
      isStatic: TEXT_CONFIG.BODY.IS_STATIC,
    });

    World.add(engine.world, body);

    // 문자 바디를 즉시 allBodies 배열에 추가
    allBodies.push(body);

    charBodies.push({
      body,
      element: charSpan,
      initialX: x,
      initialY: y,
    });
  });

  // 물리 엔진 업데이트에 따라 문자 요소 위치 업데이트. 투명한 rectangle body가 움직이는 것에 따라 문자 요소도 함께 움직이게 하는거임
  Events.on(engine, 'afterUpdate', () => {
    charBodies.forEach((item) => {
      const { body, element } = item;
      element.style.left = `${body.position.x - element.offsetWidth / 2}px`;
      element.style.top = `${body.position.y - element.offsetHeight / 2}px`;
      element.style.transform = `rotate(${body.angle}rad)`;
    });
  });
};

// 폭발 효과 함수
const createExplosion = (ctx) => {
  const { engine, screenWidth, screenHeight, allBodies, floorBodies } = ctx;
  if (ctx.isExplosionTriggered) return;
  ctx.isExplosionTriggered = true;

  // 바닥 제거
  floorBodies.forEach((body) => {
    World.remove(engine.world, body);
  });

  // 중력 비활성화
  engine.world.gravity.y = 0;

  // 화면 중앙 좌표
  const centerX = screenWidth / 2;
  const centerY = screenHeight / 2;

  // 폭발력 스케일 계산
  const explosionScaleFactor = EXPLOSION_CONFIG.SCALE.BASE_FACTOR;

  // 모든 바디에 폭발력 적용
  allBodies.forEach((body) => {
    // 물체의 중심과 폭발 중심 사이의 벡터 계산
    const forceX = body.position.x - centerX;
    const forceY = body.position.y - centerY;

    // 거리 계산
    const distance = Math.sqrt(forceX * forceX + forceY * forceY);
    const safeDistance = distance || 1; // 0으로 나누기 방지

    // 정규화된 방향 벡터 생성. 날라갈 방향을 계산한 것
    const normalizedX = forceX / safeDistance;
    const normalizedY = forceY / safeDistance;

    // 거리에 반비례하는 폭발력 계산 (가까울수록 더 강한 힘)
    const forceMagnitude =
      Math.max(EXPLOSION_CONFIG.SCALE.MIN, 1 - distance / EXPLOSION_CONFIG.SCALE.DISTANCE_FACTOR) *
      explosionScaleFactor;

    // 추가 회전력 적용
    const angularVelocity =
      (Math.random() - 0.5) * EXPLOSION_CONFIG.SCALE.ANGULAR_VELOCITY_BASE * explosionScaleFactor;

    Body.setAngularVelocity(body, angularVelocity);

    // 힘 적용
    Body.applyForce(body, body.position, {
      x: normalizedX * forceMagnitude,
      y: normalizedY * forceMagnitude,
    });
  });

  // 일정 시간 후 모든 객체 제거
  setTimeout(() => {
    // cleanup(ctx); // 명시적으로 호출안해도, onComplete()으로 인해 부모요소가 LandingLoading 컴포넌트를 언마운트하게 되고, 이 때 자동으로 useEffect의 return에서 cleanup 함수가 호출됨
    ctx.onComplete();
  }, 100);
};

// 소환 애니메이션 함수
const startSpawning = (ctx) => {
  const { screenWidth, timer } = ctx;
  // 화면 크기에 따른 필요한 치킨 수 계산
  const chickenCountMax = Math.floor(screenWidth / 8);

  // 목표 시간 설정
  const targetFillTime = CHICKEN_CONFIG.ANIMATION.DURATION;

  // 초기에 생성할 치킨 비율
  const initialChickenRatio = CHICKEN_CONFIG.ANIMATION.INITIAL_CHICKEN_RATIO;

  // 초기 치킨 수
  const initialChickenCount = Math.floor(chickenCountMax * initialChickenRatio);

  let createdCountInit = 0;
  const batchSizeInit = Math.max(
    CHICKEN_CONFIG.ANIMATION.CHICKEN_BATCH_SIZE,
    Math.ceil(initialChickenCount / 5)
  );
  const batchIntervalInit = Math.max(
    CHICKEN_CONFIG.ANIMATION.CHICKEN_BATCH_INTERVAL,
    targetFillTime / (initialChickenCount / batchSizeInit)
  );

  timer.initialChickenAnimation = setInterval(() => {
    for (let i = 0; i < batchSizeInit; i++) {
      createChicken(ctx, true);
      createdCountInit++;
      if (createdCountInit >= initialChickenCount) {
        createTextBodies(ctx);
        clearInterval(timer.initialChickenAnimation);
        timer.initialChickenAnimation = null;
        break;
      }
    }
  }, batchIntervalInit);

  // 나머지 치킨 수
  const remainingChickenCount = chickenCountMax - initialChickenCount;

  // 한 번에 생성할 치킨 묶음 크기
  const batchSizeRemaining = Math.max(
    CHICKEN_CONFIG.ANIMATION.CHICKEN_BATCH_SIZE,
    Math.ceil(remainingChickenCount / 5)
  );

  // 각 배치 사이의 간격
  const batchIntervalRemaining = Math.max(
    CHICKEN_CONFIG.ANIMATION.CHICKEN_BATCH_INTERVAL,
    targetFillTime / (remainingChickenCount / batchSizeRemaining)
  );

  let createdCountRemaining = initialChickenCount;

  // 나머지 치킨 생성
  timer.remainingChickenAnimation = setInterval(() => {
    // 배치 단위로 치킨 생성
    for (let i = 0; i < batchSizeRemaining; i++) {
      if (createdCountRemaining < chickenCountMax) {
        createChicken(ctx);
        createdCountRemaining++;
      } else {
        clearInterval(timer.remainingChickenAnimation);
        timer.remainingChickenAnimation = null;
        // 마지막 치킨이 생성된 후 1초 뒤에 폭발 효과 실행
        timer.explosionAnimation = setTimeout(
          () => createExplosion(ctx),
          EXPLOSION_CONFIG.ANIMATION.DELAY
        );
        return;
      }
    }
  }, batchIntervalRemaining);
};

// 모든 리소스를 정리하는 함수
const cleanup = (ctx) => {
  const { engine, allBodies, timer, runner, render } = ctx;

  // 물리 엔진 객체 제거
  allBodies.forEach((body) => World.remove(engine.world, body));

  // DOM 요소 제거
  document.querySelectorAll('.char_loading').forEach((el) => el.remove());

  // 타이머 정리
  Object.values(timer).forEach((id) => {
    clearTimeout(id);
    clearInterval(id);
  });

  // 엔진 정리
  Runner.stop(runner);
  Render.stop(render);
  World.clear(engine.world);
  Engine.clear(engine);
  Events.off(engine);
  render.canvas.remove();

  // 배열 비우기
  allBodies.length = 0;
};

// Matter js 엔진을 생성하고, 이후 애니메이션 요소들을 생성하고, 정리하는 커스텀 함수
export const useMatterPhysics = (physicsRef, containerRef, textRef, theme) => {
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (!physicsRef.current) return;

    const screenWidth = window.innerWidth;
    const screenHeight = window.innerHeight;

    // 엔진 생성
    const engine = Engine.create({
      gravity: {
        x: ENGINE_CONFIG.GRAVITY_X,
        y: ENGINE_CONFIG.GRAVITY_Y,
      },
    });

    // 렌더러 생성
    const render = Render.create({
      element: physicsRef.current,
      engine: engine,
      options: {
        width: screenWidth,
        height: screenHeight,
        wireframes: false,
        background: 'white',
      },
    });

    // 실행
    Render.run(render);
    const runner = Runner.create();
    Runner.run(runner, engine);

    const ctx = {
      engine,
      render,
      runner,
      screenWidth,
      screenHeight,
      allBodies: [],
      theme,
      textRef,
      containerRef,
      onComplete: () => setIsComplete(true),
      isExplosionTriggered: false,
      floorBodies: [],
      timer: {
        mainAnimation: null,
        initialChickenAnimation: null,
        remainingChickenAnimation: null,
        explosionAnimation: null,
      },
    };

    createBoundaries(ctx);

    ctx.timer.mainAnimation = setTimeout(() => {
      startSpawning(ctx);
    }, 100);

    // 정리
    return () => {
      cleanup(ctx);
    };
  }, [physicsRef, containerRef, textRef, theme]);

  return isComplete;
};
