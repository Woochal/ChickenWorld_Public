export const ENGINE_CONFIG = {
  GRAVITY_X: 0,
  GRAVITY_Y: 2,
};

export const BOUNDARY_CONFIG = {
  FLOOR_THICKNESS: 30, // 바닥 두께. 너무 얇으면 치킨이 통과해버림
  WALL_THICKNESS: 10,
  WALL_HEIGHT_OFFSET: 10, // 외벽 높이 오프셋. 치킨이 벽을 넘어가는 모습이 안보이기 위함
};

export const CHICKEN_CONFIG = {
  WIDTH: 80,
  HEIGHT: 120,
  RESTITUTION: 0.6, // 탄성. 튕김 정도
  FRICTION: 0.3, // 마찰
  DENSITY: 0.001, // 밀도. 물체의 무게
  CHAMFER_RADIUS: 20, // 모서리 둥글기

  RENDER: {
    FILL_COLOR: '#ffffff',
    STROKE_COLOR: 'red',
    STROKE_WIDTH: 3,
    SCALE: 0.3, // x, y 스케일이 같다면 하나로 통일
  },

  PHYSICS: {
    ROTATION_FORCE: 0.2,
  },

  ANIMATION: {
    DURATION: 1000,
    INITIAL_CHICKEN_RATIO: 0.5,
    CHICKEN_BATCH_SIZE: 3,
    CHICKEN_BATCH_INTERVAL: 50,
  },
};

export const TEXT_CONFIG = {
  CONTENT: '온 세상이 치킨이다!',
  POSITION: 'absolute',
  FONT_SIZE: 'clamp(100px, 12vw, 200px)',
  FONT_WEIGHT: 'bold',
  FONT_FAMILY: 'CookieRun-Black',
  COLOR: 'black',
  STROKE_COLOR: 'transparent',
  STROKE_WIDTH: 3,
  Y_OFFSET_FACTOR: 0.5, // 텍스트의 시작 위치를 조절하기 위한 인수
  CHAR_HEIGHT_FACTOR: 0.7, // getBoundingClientRect()으로 받아온 높이값은 실제 텍스트보다 좀 큰 느낌이라서 조절해줘야 함
  BODY: {
    RESTITUTION: 0.75,
    FRICTION: 0.5,
    FRICTION_AIR: 0.0175,
    RENDER: {
      fillStyle: 'transparent',
      strokeStyle: 'transparent',
      lineWidth: 3,
    },
    IS_STATIC: false,
  },
};

export const EXPLOSION_CONFIG = {
  SCALE: {
    BASE_FACTOR: 5.5,
    MIN: 0.03,
    DISTANCE_FACTOR: 100,
    ANGULAR_VELOCITY_BASE: 0.3,
  },
  ANIMATION: {
    DELAY: 2000,
  },
};
