import { memo } from 'react';
import styled from 'styled-components';
import { useGSAP } from '@gsap/react';
import { LandingDescriptionAnimation } from '../animations';
import {
  ANIMATED_TEXTS,
  ANIMATED_TEXT_CONFIGS,
  TEXT_CONFIGS,
} from '../Constants/descriptionConfig';

const LandingDescription = () => {
  useGSAP(() => {
    const animations = LandingDescriptionAnimation();

    return () => {
      if (animations) {
        animations.cleanup();
      }
    };
  }, []);

  return (
    <Container id="LandingDescription">
      <FilterWrapper id="Section2Filter" />
      <ContentWrapper>
        <BackgroundWrapper id="BackgroundWrapper">
          <BackgroundTextWrapper id="BackgroundTextWrapper">
            {TEXT_CONFIGS.map((top, i) => (
              <BackgroundText
                key={i}
                top={top}
                color={i % 2 === 0 ? 'border' : 'filled'}
                stroke={i % 2 === 0 ? 'border' : 'filled'}
                className="BackgroundText"
              >
                CHICKEN
              </BackgroundText>
            ))}
          </BackgroundTextWrapper>
          {ANIMATED_TEXT_CONFIGS.map((position, i) => (
            <BackgroundAnimatedText
              key={i}
              className="BackgroundAnimatedText"
              top={position.top}
              fontSize={position.fontSize}
              animationTime={position.animationTime}
            >
              {ANIMATED_TEXTS[position.textIndex]}
            </BackgroundAnimatedText>
          ))}
        </BackgroundWrapper>
      </ContentWrapper>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: ${(props) => props.theme.color.white};
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  perspective: 1000px;
`;

const FilterWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  z-index: 999;
  pointer-events: none;

  &::after {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
    background: radial-gradient(
      circle at center,
      transparent 30%,
      rgba(0, 0, 0, 0.4) 90%,
      rgba(0, 0, 0, 0.8) 100%
    );
  }
`;

const ContentWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  transform-style: preserve-3d;
  transition: transform 0.1s ease-out;
  z-index: 100;
`;

const BackgroundWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 3;
`;

const BackgroundTextWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  z-index: 1000;
`;

const BackgroundText = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  justify-content: center;
  align-items: center;
  font-family: 'CookieRun-Black';
  font-size: 60vh;
  font-style: italic;
  letter-spacing: -2vh;
  rotate: -15deg;
  color: ${(props) => (props.color === 'border' ? 'transparent' : props.theme.color.black)};
  -webkit-text-stroke: 3px
    ${(props) => (props.color === 'border' ? props.theme.color.black : 'transparent')};
  top: ${(props) => props.top};
  left: 0;
  z-index: 6;
`;

// 메모이제이션을 통해 불필요한 리렌더링 방지. 부모가 리렌더링 되더라도 props가 변경되지 않으면 리렌더링 되지 않음.
const BackgroundAnimatedText = memo(styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  justify-content: center;
  align-items: center;
  font-family: 'CookieRun-Bold';
  font-size: ${(props) => props.fontSize};
  font-style: italic;
  letter-spacing: -1vh;
  rotate: -15deg;
  color: ${(props) => props.theme.color.base4};
  top: ${(props) => props.top};
  left: 0;
  white-space: nowrap;
  animation: moveText ${(props) => props.animationTime}s linear infinite;

  @keyframes moveText {
    0% {
      transform: translate3d(100%, 0, 0);
    }
    100% {
      transform: translate3d(-3000%, 0, 0);
    }
  }
`);

export default LandingDescription;
