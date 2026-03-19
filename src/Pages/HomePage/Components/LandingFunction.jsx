import styled, { keyframes } from 'styled-components';
import { LandingFunctionAnimation } from '../animations';
import { useGSAP } from '@gsap/react';
import LandingFunctionCard from './LandingFunctionCard';
import BookSDiv from './Model/BookSDiv';
import ColosseumSDiv from './Model/ColosseumSDiv';
import MarketSDiv from './Model/MarketSDiv';
import AgoraSDiv from './Model/AgoraSDiv';
import Stars from './Stars';

const LandingFunction = ({ currentSection }) => {
  useGSAP(() => {
    const animations = LandingFunctionAnimation();

    return () => {
      if (animations) {
        animations.cleanup();
      }
    };
  }, []);

  return (
    <Container>
      <Stars id="LandingFunctionDiamondField" />

      <SpotlightTextContainer>
        <FeatureText id="LandingFunctionFeatureText">LANDMARKS</FeatureText>
      </SpotlightTextContainer>

      <LandingFunctionCard
        id="LandingFunctionCardBook"
        url="/dictionary"
        title="도서관"
        description="모든 치킨 정보가 그곳에 있다."
        hoverDescription="모든 브랜드 치킨에 대한 정보와 평가를 확인할 수 있는 치킨 도서관!"
        currentSection={currentSection}
      >
        <BookSDiv />
      </LandingFunctionCard>
      <LandingFunctionCard
        id="LandingFunctionCardColosseum"
        url="/arena"
        title="투기장"
        description="살아남았다는 것은 맛있다는 것."
        hoverDescription="종류별로 선호도를 알아보는 치킨 투기장!"
        currentSection={currentSection}
      >
        <ColosseumSDiv />
      </LandingFunctionCard>
      <LandingFunctionCard
        id="LandingFunctionCardMarket"
        url="/market"
        title="시장"
        description="얼마까지 알아보고 오셨어?"
        hoverDescription="모든 치킨 할인 정보를 확인할 수 있는 치킨 시장!"
        currentSection={currentSection}
      >
        <MarketSDiv />
      </LandingFunctionCard>
      <LandingFunctionCard
        id="LandingFunctionCardAgora"
        url="/forum"
        title="토론장"
        description="치킨의 과거, 미래와 현재를 논하다."
        hoverDescription="치킨에 대한 다양한 이야기를 나누는 치킨 토론장!"
        currentSection={currentSection}
      >
        <AgoraSDiv />
      </LandingFunctionCard>
      <DescriptionWrapper id="FunctionDescriptionWrapper">
        <DescriptionText id="FunctionDescriptionText"></DescriptionText>
      </DescriptionWrapper>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  display: flex;
  gap: 4vh;
  justify-content: center;
  align-items: center;
  z-index: 10008;
  position: relative;
`;

// 빛이 깜빡이는 애니메이션
const glowAnimation = keyframes`
  0% { opacity: 0.7; }
  50% { opacity: 0.9; }
  100% { opacity: 0.7; }
`;

// 텍스트와 빛 효과를 담는 컨테이너
const SpotlightTextContainer = styled.div`
  position: absolute;
  top: 10%;
  left: 50%;
  transform: translateX(-50%);
  z-index: 10001;
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  pointer-events: none;
`;

const FeatureText = styled.div`
  font-size: 12vh;
  font-family: 'CookieRun-Black';
  color: rgba(255, 255, 255, 0.07);
  text-shadow: 0 0 0px rgba(255, 255, 255, 1);
  z-index: 10001;
  pointer-events: none;
  user-select: none;
  position: relative;
  animation: ${glowAnimation} 1s infinite ease-in-out;
`;

const DescriptionText = styled.div`
  justify-content: center;
  font-size: 2vw;
  color: ${(props) => props.theme.color.white};
  border-radius: 10px;
  padding: 10px 20px;
  margin-bottom: 2vh;
`;

const DescriptionWrapper = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  display: flex;
  opacity: 0;
  justify-content: center;
  align-items: end;
  z-index: 10100;
  pointer-events: none;
`;

export default LandingFunction;
