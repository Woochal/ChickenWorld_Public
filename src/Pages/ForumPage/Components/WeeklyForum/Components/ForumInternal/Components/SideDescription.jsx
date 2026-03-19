import React from 'react';
import styled from 'styled-components';
import characterImgRight from '../../../../../../../assets/images/character_forum_left2.png';
import characterImgLeft from '../../../../../../../assets/images/character_forum_right_center.png';
import { getKoreanDate, getSide } from '../../../../../../../utils/dateUtils';
import Join from './Join';
import Betting from './Betting';
import { useTheme } from 'styled-components';
import SDiv from '../../../../../../../components/common/SDiv';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import TopArgument from './topArgument/TopArgument';
import { useQuery } from '@tanstack/react-query';
import { getDebateDayLogScrollAPI } from '@/api/forum';
import { selectedSideRecoil } from '../../../../../../../Atom/ForumAtom';
import { useRecoilValue } from 'recoil';

const SideDescription = ({ viewType, setViewType }) => {
  const koreanDate = getKoreanDate();
  const todaySide = getSide();
  const theme = useTheme();
  const currentSide = useRecoilValue(selectedSideRecoil);
  const { data: argumentData } = useQuery({
    queryKey: ['forumTopArguments'],
    queryFn: () =>
      getDebateDayLogScrollAPI(
        {
          sort: 'popular',
          date: koreanDate.date,
        },
        1,
        3
      ),
  });

  useGSAP(() => {
    gsap.fromTo(
      '#ForumSideTitle',
      {
        scale: 0.2,
        opacity: 0,
      },
      {
        scale: 1,
        opacity: 1,
        duration: 0.5,
        ease: 'power2.inOut',
      }
    );

    gsap.fromTo(
      '#ForumSideImgCenter',
      {
        opacity: 0,
        scale: 0.7,
        y: '100%',
      },
      {
        opacity: 1,
        scale: 1.2,
        y: '40%',
        duration: 0.5,
        delay: 0.5,
        ease: 'power2.inOut',
      }
    );

    gsap.fromTo(
      '#ForumSideContent',
      {
        opacity: 0,
        scale: 0.7,
        y: '100%',
      },
      {
        opacity: 1,
        scale: 1,
        y: '0%',
        duration: 0.5,
        delay: 0.2,
        ease: 'power2.inOut',
      }
    );

    gsap.fromTo(
      '#ForumInternalGoBackButton',
      {
        opacity: 0,
        scale: 0.7,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        delay: 0.7,
        ease: 'power2.inOut',
      }
    );

    gsap.fromTo(
      `#ForumInternalSpeechBubble`,
      {
        opacity: 0,
        scale: 0.8,
        text: ' ',
      },
      {
        opacity: 1,
        scale: 2,
        text: ' ',
        duration: 0.2,
        delay: 1.2,
        ease: 'power2.inOut',
        onStart: () => {
          gsap.fromTo(
            `#ForumInternalSpeechBubble`,
            {
              text: ' ',
            },
            {
              text: currentSide ? '논리정연한 주장을 해야해!' : '좋은 의견을 모아보자구!',
              duration: 0.5,
              ease: 'power2.inOut',
            }
          );
        },
      }
    );
  }, []);

  return (
    <Container>
      <SDiv
        id="ForumSideTitle"
        width="50%"
        height="10%"
        innerHeight="80%"
        borderRadius="15px"
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        hoverAnimation={false}
      >
        <SideTitle>{currentSide ? '찬성파' : '반대파'}</SideTitle>
      </SDiv>
      <ImgContainer>
        <SpeechBubble id="ForumInternalSpeechBubble" />
        <CharacterImg
          id="ForumSideImgCenter"
          src={currentSide ? characterImgRight : characterImgLeft}
        />
      </ImgContainer>
      <SDiv
        id="ForumSideContent"
        width="100%"
        height="50%"
        innerHeight="95%"
        borderRadius="15px"
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        hoverAnimation={false}
        style={{
          zIndex: 1,
        }}
      >
        <Content>
          <SideInfo>
            <Join />
            <Betting />
          </SideInfo>
          <SideArgument>
            <SideArgumentTitle>
              주장 TOP 3
              <ButtonDiv>
                <SDiv
                  width="100%"
                  height="70%"
                  innerHeight="80%"
                  borderRadius="10px"
                  backgroundColor={theme.color.sub3}
                  shadowColor={theme.color.sub3_shadow}
                  onClick={() => (currentSide === todaySide ? setViewType(true) : null)}
                  hoverAnimation={false}
                >
                  전체보기
                </SDiv>
              </ButtonDiv>
            </SideArgumentTitle>
            <Top3Argument>
              {todaySide === currentSide ? (
                <>
                  {argumentData?.map((data, key) => (
                    <TopArgument key={key} data={data} isLast={key === argumentData.length - 1} />
                  ))}
                </>
              ) : (
                <EmptyText>
                  오늘은 {currentSide ? '반대파' : '찬성파'}가 주장하는 날이에요
                </EmptyText>
              )}
            </Top3Argument>
          </SideArgument>
        </Content>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 50%;
  height: 85%;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  margin-top: 90px;
  /* border: 1px solid red; */
`;

const Content = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  padding: 3% 5%;
  /* border: 1px solid blue; */
`;

const SideTitle = styled.div`
  width: 90%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 2vw, 30px);
  border-radius: 20px;
`;

const ImgContainer = styled.div`
  width: 100%;
  height: 40%;
  aspect-ratio: 1/1;
  position: relative;
  justify-content: center;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const CharacterImg = styled.img`
  /* width: 100%; */
  height: 100%;
  object-fit: cover;
`;

const SpeechBubble = styled.div`
  position: absolute;
  top: 20%;
  min-width: 40px;
  max-width: 200px;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  margin-bottom: 20px;
  padding: 0.5vw 1vw;

  font-size: clamp(8px, 1vw, 10px);
  white-space: normal;
  word-break: keep-all;
  text-align: center;

  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  opacity: 0;
  transform-origin: bottom center;
  border-radius: 15px;
  outline: 0.15em solid ${(props) => props.theme.color.black};
  z-index: 1;

  &:after {
    content: '';
    position: absolute;
    bottom: -0.7em;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 0.8em solid transparent;
    border-right: 0.8em solid transparent;
    border-top: 0.8em solid ${(props) => props.theme.color.white};
  }

  &:before {
    content: '';
    position: absolute;
    bottom: -0.9em;
    left: 50%;
    transform: translateX(-50%);
    width: 0;
    height: 0;
    border-left: 0.9em solid transparent;
    border-right: 0.9em solid transparent;
    border-top: 0.9em solid ${(props) => props.theme.color.black};
    z-index: -1;
  }
`;

const SideInfo = styled.div`
  width: 100%;
  height: 20%;
  /* padding: 5% 0; */
  gap: 4%;
  /* border: 1px solid red; */
`;

const InfoLeft = styled.div`
  width: 40%;
  height: 100%;
  /* border: 1px solid red; */
`;

const InfoRight = styled.div`
  width: 60%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  gap: 10%;
  padding: 5% 0;
  /* border: 1px solid blue; */
`;

const SideArgument = styled.div`
  width: 100%;
  height: 72%;
  flex-direction: column;
  border-radius: 20px;
  background-color: ${(props) => props.theme.color.sub5};
  margin-top: 3%;
  overflow-y: hidden;
  border: 2px solid ${(props) => props.theme.color.black};
`;

const SideArgumentTitle = styled.div`
  width: 100%;
  height: 30%;
  position: relative;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 2vw, 30px);
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const ButtonDiv = styled.div`
  width: 13%;
  height: 100%;
  /* justify-content: end; */
  align-items: center;
  position: absolute;
  right: 2%;
  top: 0;
  /* border: 1px solid red; */
`;

const Top3Argument = styled.div`
  width: 100%;
  height: 70%;
  flex-direction: column;
  overflow-y: hidden;
  border-radius: 0 20px 20px 0;
  /* border: 1px solid red; */
`;

const EmptyText = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 2vw, 30px);
  color: ${(props) => props.theme.color.base5};
`;
export default SideDescription;
