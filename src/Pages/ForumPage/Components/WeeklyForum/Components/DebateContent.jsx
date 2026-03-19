import React from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { getDebateDataCurrentAPI, getSelectedArgumentsAPI } from '@/api/forum';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import ArgumentList from './arguments/ArgumentList';

const DebateContent = () => {
  const theme = useTheme();

  const { data: debateDataCurrent = {} } = useQuery({
    queryKey: ['debateDataCurrent'],
    queryFn: () => getDebateDataCurrentAPI(),
  });

  const { data: selectedArgument = [] } = useQuery({
    queryKey: ['selectedArgument'],
    queryFn: () => getSelectedArgumentsAPI(),
  });

  useGSAP(() => {
    gsap.fromTo(
      `#DebateContentTitle`,
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1.05,
        duration: 0.3,
        delay: 0.4,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(`#DebateContentTitle`, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out',
          });
        },
      }
    );
    gsap.fromTo(
      `#DebateLog`,
      {
        opacity: 0,
        scale: 0.5,
      },
      {
        opacity: 1,
        scale: 1.05,
        duration: 0.3,
        delay: 0.7,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to(`#DebateLog`, {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out',
          });
        },
      }
    );
  }, []);

  return (
    <Container>
      {/* <PlateImg src={PlateImage} /> */}
      <DebateTitle>
        <SDiv
          id="DebateContentTitle"
          width="100%"
          height="100%"
          innerHeight="85%"
          // backgroundColor={theme.color.white}
          // shadowColor={theme.color.base5}
          backgroundColor={theme.color.sub4}
          shadowColor={theme.color.sub_dark_shadow}
          textColor={theme.color.black}
          textSize="clamp(15px, 1.5vw, 20px)"
          outline="2.5px"
          boxShadowOffset="3px"
          borderRadius="20px"
          scale="3px"
        >
          <DebateTitleText>
            <span>{debateDataCurrent.topic}</span>
          </DebateTitleText>
        </SDiv>
      </DebateTitle>
      <DebateLog>
        <SDiv
          id="DebateLog"
          width="100%"
          height="100%"
          innerHeight="95%"
          // backgroundColor={theme.color.white}
          // shadowColor={theme.color.base5}
          backgroundColor={theme.color.sub4}
          shadowColor={theme.color.sub_dark_shadow}
          textColor={theme.color.black}
          textSize="clamp(15px, 1.5vw, 20px)"
          outline="2.5px"
          boxShadowOffset="3px"
          borderRadius="20px"
          scale="3px"
        >
          <DebateLogTitle>주간 토론 로그</DebateLogTitle>
          <DebateLogContent>
            <ArgumentList argumentList={selectedArgument} />
          </DebateLogContent>
        </SDiv>
      </DebateLog>
    </Container>
  );
};

const Container = styled.div`
  width: 50%;
  height: calc(88vh - 70px);
  display: flex;
  flex-direction: column;
  /* align-items: space-between; */
  justify-content: space-between;
  margin-top: 70px;
  /* background-color: ${(props) => props.theme.color.sub3};
    border-radius: 20px; */
  /* border: 6px solid ${(props) => props.theme.color.sub_dark}; */
  /* box-sizing: content-box; */
  z-index: 2;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const PlateImg = styled.img`
  /* width: 100%; */
  height: 100%;
  object-fit: cover;
`;

const DebateTitle = styled.div`
  width: 100%;
  height: 20%;
  display: flex;
  justify-content: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const DebateTitleText = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: clamp(20px, 3vw, 30px);
  font-family: 'CookieRun-Bold';
  text-align: center;
  word-break: keep-all;
  padding: 0 10px;
  text-align: center;
  word-break: keep-all;
  overflow: hidden;

  & > span {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    overflow: hidden;
  }
`;

const DebateLog = styled.div`
  width: 100%;
  height: 78%;
  display: flex;
  justify-content: center;
  align-items: center;
`;
const DebateLogTitle = styled.div`
  width: 100%;
  height: 10%;
  display: flex;
  justify-content: center;
  align-items: center;
  text-align: center;
  padding: 0 10px;
  font-size: clamp(15px, 2vw, 20px);
  /* border-bottom: 1px solid ${(props) => props.theme.color.base6}; */
`;

const DebateLogContent = styled.div`
  width: 100%;
  height: 90%;
  padding: 0 5% 3% 5%;
  overflow-y: auto;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

export default DebateContent;
