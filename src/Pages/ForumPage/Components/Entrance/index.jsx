import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import SDiv from '../../../../components/common/SDiv';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import AgoraImg from '../../../../assets/images/agora.png';
import Guide from '../../../../assets/images/character_forum.png';
import { useNavigate } from 'react-router-dom';
import Board from './Components/Board';
import { getKoreanDate, getSide } from '../../../../utils/dateUtils';

const ForumEntrance = () => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [animationComplete, setAnimationComplete] = useState(false);
  const currentDay = getKoreanDate();
  const currentSide = getSide();
  // const [debateDataCurrent, setDebateDataCurrent] = useState({
  //     currentDate: "수요일",
  //     currentSide: "찬성",
  // });
  // 초기 애니메이션
  useGSAP(() => {
    gsap.killTweensOf('#ForumAgoraImg, #ForumGuideImg'); // 모든 기존 애니메이션 취소
    gsap.fromTo(
      '#ForumGuideImgWrapper',
      {
        right: '50%',
        y: '0%',
      },
      {
        right: '15%',
        y: '0%',
        duration: 1.5,
        ease: 'power4.inOut',
        delay: 0.2,
      }
    );
    gsap.fromTo(
      '#ForumGuideImg',
      {
        scale: 1,
      },
      {
        scale: 2,
        duration: 1.5,
        ease: 'power4.inOut',
        delay: 0.2,
      }
    );
    gsap.fromTo(
      '#ForumAgoraImg',
      {
        scale: 1,
        y: 0,
      },
      {
        scale: 2,
        y: '10%',
        duration: 1.5,
        ease: 'power4.inOut',
        delay: 0.2,
        onComplete: () => {
          // gsap.fromTo("#WeeklyForumButtonDiv", {
          //     scale: 0.8,
          //     opacity: 0,
          // },{
          //     scale: 1,
          //     opacity: 1,
          //     duration: 0.5,
          //     ease: "power2.inOut",
          // })
          // gsap.fromTo("#FreeForumButtonDiv", {
          //     scale: 0.8,
          //     opacity: 0,
          // },{
          //     scale: 1,
          //     opacity: 1,
          //     duration: 0.5,
          //     delay: 0.2,
          //     ease: "power2.inOut",
          // })
          gsap.fromTo(
            '#SpeechBubble',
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
              delay: 0.7,
              ease: 'power2.inOut',
              onStart: () => {
                gsap.fromTo(
                  '#SpeechBubble',
                  {
                    text: ' ',
                  },
                  {
                    text: '토론장에 온걸 환영해!',
                    duration: 1,
                    // delay: 0.1,
                    ease: 'power2.inOut',
                    onComplete: () => {
                      gsap.fromTo(
                        '#SpeechBubble',
                        {
                          text: '토론장에 온걸 환영해!',
                        },
                        {
                          text: '',
                          duration: 0.2,
                          delay: 1,
                          ease: 'power2.inOut',
                          onComplete: () => {
                            gsap.to('#SpeechBubble', {
                              text: `오늘은 ${currentDay.day}, ${currentSide ? '찬성' : '반대'}파의 ${['월요일', '화요일'].includes(currentDay.day) ? '입론' : '반론'}이 있는 날이야!`,
                              top: '-25%',
                            });
                          },
                        }
                      );
                    },
                  }
                );
              },
            }
          );
        },
      }
    );
  }, []);

  return (
    <Container>
      <BackgroundImg src={AgoraImg} id="ForumAgoraImg" />
      <GuideImgWrapper id="ForumGuideImgWrapper">
        <GuideImg src={Guide} id="ForumGuideImg" />
        <SpeechBubble id="SpeechBubble" />
      </GuideImgWrapper>
      <Board />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: end;
  background-color: ${(props) => props.theme.color.sub3};
`;

const BackgroundImg = styled.img`
  width: 102%;
  /* height: 100%; */
  min-height: 50%;
  object-fit: cover;
  transform-origin: bottom center;
`;

const GuideImgWrapper = styled.div`
  position: absolute;
  bottom: 1%;
  width: 20%;
  min-width: 100px;
  height: 20vw;
  min-height: 200px;
  transform: translateX(50%);
  justify-content: center;
  z-index: 1;
  /* border: 1px solid black; */
`;

const GuideImg = styled.img`
  width: 50%;
  min-width: 100px;
  position: absolute;
  bottom: 1%;
  object-fit: cover;
  transform-origin: bottom center;
`;

const SpeechBubble = styled.div`
  position: absolute;
  top: -20%;
  margin-bottom: 10px;
  padding: 0.5vw 1vw;
  /* background-color: ${(props) => props.theme.color.sub3}; */
  background-color: ${(props) => props.theme.color.white};
  border-radius: 15px;
  font-size: clamp(8px, 1.5vw, 15px);
  min-width: 40px;
  /* width: max-content;  */
  max-width: 200px;
  white-space: normal;
  word-break: keep-all;
  text-align: center;
  justify-content: center;
  align-items: center;
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
  opacity: 0;
  transform-origin: bottom center;
  outline: clamp(1px, 0.3vw, 2px) solid ${(props) => props.theme.color.black};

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
    /* border-top: 0.8em solid ${(props) => props.theme.color.sub3}; */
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
export default ForumEntrance;
