import styled, { useTheme } from 'styled-components';
import { useGSAP } from '@gsap/react';
import { WorldDemo, CloudSmall, CloudMedium, CloudLarge, Sun } from '@/assets/images/landing';
import SDiv from '@/components/common/SDiv.jsx';
import { useRecoilState, useRecoilValue } from 'recoil';
import { isFirstMount, loadingFinished } from '../../../Atom/LandingAtom';
import { LandingTitleAnimation } from '../animations';

const LandingTitle = () => {
  const theme = useTheme();
  const isLoadingFinished = useRecoilValue(loadingFinished);
  const [isFirstMounted, setIsFirstMounted] = useRecoilState(isFirstMount);

  // 애니메이션 불러오기
  useGSAP(() => {
    if (!isLoadingFinished) return;

    try {
      const animations = LandingTitleAnimation(isFirstMounted);

      // 첫 마운트가 아닌 경우
      if (!isFirstMounted) {
        // ScrollTrigger 강제 업데이트 및 리프레시
        animations.update();
      }
      // 첫 마운트인 경우
      else {
        setIsFirstMounted(false);
      }

      // 클린업 함수 - ScrollTrigger 정리
      return () => {
        if (animations && animations.cleanup) {
          animations.cleanup();
        }
      };
    } catch (error) {
      console.error('Error initializing LandingTitle animations:', error);
    }
  }, [isLoadingFinished]);

  return (
    <Container id="LandingTitleContainer">
      <Middle id="LandingTitleMiddle">
        <SunImage src={Sun} id="LandingTitleSunImage" alt="sun" />
        <CloudSmallImage src={CloudSmall} id="LandingTitleCloudSmallImage" alt="cloud_small" />
        <CloudMediumImage src={CloudMedium} id="LandingTitleCloudMediumImage" alt="cloud_medium" />
        <CloudLargeImage src={CloudLarge} id="LandingTitleCloudLargeImage" alt="cloud_large" />
        <WorldImage src={WorldDemo} id="LandingTitleWorldImage" alt="world" />
      </Middle>
      <Front id="LandingTitleFront">
        <SDiv
          id="LandingTitleSDiv"
          width="20vw"
          height="15vh"
          innerHeight="13vh"
          backgroundColor={theme.color.main_bright}
          shadowColor={theme.color.main_dark}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          style={{
            overflow: 'hidden',
            maxWidth: '600px',
            minWidth: '300px',
            maxHeight: '300px',
            marginBottom: '4vh',
          }}
        >
          <FrontTextDivTop id="LandingTitleSignText">치킨월드</FrontTextDivTop>
        </SDiv>
      </Front>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: none;
`;

const Middle = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: fixed;
  opacity: 0;
`;

const Front = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: end;
  align-items: end;
  padding-right: 2vw;
  opacity: 0;
  z-index: 3;
`;

const FrontTextDivTop = styled.div`
  display: flex;
  height: 90%;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.white};
  font-size: clamp(70px, 4.5vw, 5vw);
  font-family: 'CookieRun-Black';
  letter-spacing: -0.2vw;
  line-height: 1.1;
  overflow: hidden;
  margin-bottom: 10px;
  -webkit-text-stroke: 2px ${(props) => props.theme.color.black};
`;

const WorldImage = styled.img`
  width: 70vh;
  object-fit: cover;
`;

const SunImage = styled.img`
  width: 8vh;
  aspect-ratio: 1/1;
  object-fit: cover;
  position: absolute;
  top: 23%;
  left: 38%;
  transform: translate(-50%, -50%);
  z-index: 3;
`;
const CloudSmallImage = styled.img`
  width: 8vh;
  object-fit: cover;
  position: absolute;
  top: 32%;
  left: 62%;
  transform: translate(-50%, -50%);
  z-index: 3;
`;

const CloudMediumImage = styled.img`
  width: 12vh;
  object-fit: cover;
  position: absolute;
  top: 25%;
  left: 60%;
  transform: translate(-50%, -50%);
`;

const CloudLargeImage = styled.img`
  width: 15vh;
  object-fit: cover;
  position: absolute;
  top: 35%;
  left: 37%;
  transform: translate(-50%, -50%);
  z-index: 3;
`;

export default LandingTitle;
