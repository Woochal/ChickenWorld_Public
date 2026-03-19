import { useMemo } from 'react';
import styled, { keyframes } from 'styled-components';

const STAR_SVG_PATH =
  'M29978.62 165.74c7.11,-0.12 14.24,-0.11 21.42,0.06 250.86,6.17 448.64,193.43 441.76,418.25 -88.82,2771.63 498.52,5843.39 1747.26,8992.96 1206.07,3042.02 3026.8,6150.83 5448.87,9126.84 2151.61,2643.7 4579.54,4939.56 7135.08,6818.05 2616.12,1923.02 5363.12,3406.13 8080.84,4374.44 233.14,82.87 347.18,319.45 254.71,528.39 -49.1,110.95 -146.57,191.8 -262.11,230.82l0.28 0.64c-2552.69,862.46 -5198.17,2264.13 -7837.83,4248.52 -2486.13,1868.98 -4962.53,4250.45 -7346.78,7179.96 -2314.01,2843.24 -4079.27,5808.17 -5284.14,8720.57 -1248.29,3017.38 -1892.61,5971.37 -1920.01,8668 -1.96,224.82 -206.93,405.63 -457.79,403.87 -7.23,-0.05 -14.41,-0.26 -21.56,-0.62 -7.15,0.36 -14.33,0.57 -21.55,0.62 -250.86,1.76 -455.84,-179.05 -457.8,-403.87 -27.4,-2696.62 -671.7,-5650.61 -1920.02,-8668.01 -1204.86,-2912.4 -2970.12,-5877.33 -5284.13,-8720.56 -2384.25,-2929.52 -4860.65,-5310.99 -7346.79,-7179.96 -2639.65,-1984.39 -5285.13,-3386.06 -7837.82,-4248.52l0.27 -0.64c-115.54,-39.02 -213.01,-119.87 -262.11,-230.82 -92.47,-208.94 21.57,-445.52 254.71,-528.39 2717.72,-968.31 5464.72,-2451.42 8080.84,-4374.44 2555.54,-1878.49 4983.47,-4174.35 7135.08,-6818.05 2422.08,-2976.01 4242.81,-6084.83 5448.89,-9126.84 1248.73,-3149.58 1836.06,-6221.34 1747.25,-8992.96 -6.89,-224.82 190.89,-412.08 441.75,-418.25 7.18,-0.17 14.32,-0.18 21.43,-0.06z';

// 별이 깜빡이는 애니메이션
const twinkleAnimation = keyframes`
0% { opacity: 0.2; }
50% { opacity: 0.7; }
100% { opacity: 0.2; }
`;

const Stars = ({ id }) => {
  // 다이아몬드 속성 배열 생성
  const stars = useMemo(() => {
    return Array.from({ length: 30 }, () => ({
      size: Math.random() * 12 + 10, // 4-16px 크기
      left: Math.random() * 100,
      top: Math.random() * 100,
      blur: Math.random() * 2, // 블러는 약간만 줘서 다이아몬드 모양이 유지되게
      duration: Math.random() * 5 + 3,
      delay: Math.random() * 5,
      rotation: Math.random() * 360, // 회전 각도
    }));
  }, []);

  return (
    <StarContainer id={id}>
      {stars.map((star, index) => (
        <Star
          key={index}
          size={star.size}
          left={star.left}
          top={star.top}
          blur={star.blur}
          duration={star.duration}
          delay={star.delay}
        >
          <svg width={star.size} height={star.size} viewBox="0 0 60000 75000">
            <path fill="#ffffff" d={STAR_SVG_PATH} />
          </svg>
        </Star>
      ))}
    </StarContainer>
  );
};

// 별 컨테이너
const StarContainer = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0;
  overflow: hidden;
  z-index: 10000;
  pointer-events: none;
`;

// Star 컴포넌트 대신 Star 컴포넌트 구현
const Star = styled.div`
  position: absolute;
  left: ${(props) => props.left}%;
  top: ${(props) => props.top}%;
  opacity: 0.2;
  filter: blur(${(props) => props.blur}px);
  animation: ${twinkleAnimation} ${(props) => props.duration}s infinite ease-in-out;
  animation-delay: ${(props) => props.delay}s;
  z-index: 10000;
  pointer-events: none;
  width: ${(props) => props.size}px;
  height: ${(props) => props.size}px;

  & svg {
    width: 100%;
    height: 100%;
    fill: rgba(255, 255, 255, 0.8);
    filter: drop-shadow(0 0 ${(props) => props.size * 0.5}px rgba(255, 255, 255, 0.3));
  }
`;

export default Stars;
