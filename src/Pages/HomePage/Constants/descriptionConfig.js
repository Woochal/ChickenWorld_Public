const repeat = (text, count) => {
  return `${text} `.repeat(count).trim();
};

export const ANIMATED_TEXTS = [
  repeat('CHICKEN WORLD', 70),
  repeat('치킨월드', 200),
  repeat('온 세상이 치킨이다', 100),
];

export const ANIMATED_TEXT_CONFIGS = [
  { top: '-78%', fontSize: '15vh', animationTime: 300, textIndex: 0 },
  { top: '-65%', fontSize: '10vh', animationTime: 200, textIndex: 1 },
  { top: '-50%', fontSize: '20vh', animationTime: 100, textIndex: 0 },
  { top: '-33%', fontSize: '12vh', animationTime: 150, textIndex: 2 },
  { top: '-22%', fontSize: '8vh', animationTime: 300, textIndex: 0 },
  { top: '-10%', fontSize: '15vh', animationTime: 200, textIndex: 2 },
  { top: '8%', fontSize: '22vh', animationTime: 400, textIndex: 0 },
  { top: '25%', fontSize: '10vh', animationTime: 120, textIndex: 1 },
  { top: '40%', fontSize: '20vh', animationTime: 300, textIndex: 0 },
  { top: '55%', fontSize: '15vh', animationTime: 150, textIndex: 2 },
  { top: '68%', fontSize: '10vh', animationTime: 300, textIndex: 0 },
  { top: '80%', fontSize: '15vh', animationTime: 400, textIndex: 1 },
];

export const TEXT_CONFIGS = ['-150%', '-100%', '-50%', '0%', '50%', '100%', '150%'];
