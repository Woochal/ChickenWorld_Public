import React, { useState } from 'react';
import styled from 'styled-components';
import characterImageLeft from '../../../../../assets/images/character_forum_left2.png';
import characterImageRight from '../../../../../assets/images/character_forum_right.png';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import Modal from '../../../../../components/common/Modal';
import { isLoggedInRecoil } from '../../../../../Atom/LoginAtom';
import { useRecoilState } from 'recoil';
import { selectedSideRecoil } from '../../../../../Atom/ForumAtom';
const DebateSide = ({ side }) => {
  const navigate = useNavigate();
  const theme = useTheme();
  const [selectedSide, setSelectedSide] = useRecoilState(selectedSideRecoil);

  useGSAP(() => {
    if (side === 'right') {
      gsap.fromTo(
        `#DebateCharacterImgWrapper_${side}`,
        {
          x: '100vw',
        },
        {
          x: '0vw',
          duration: 1,
          delay: 0.7,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.fromTo(
              `#DebateCharacterImg_${side}`,
              {
                scale: 0.8,
                opacity: 0,
              },
              {
                scale: 1,
                opacity: 1,
                duration: 0.3,
                delay: 0.1,
                ease: 'power2.inOut',
                onComplete: () => {
                  gsap.fromTo(
                    `#SpeechBubbleInside_${side}`,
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
                      delay: 0.4,
                      ease: 'power2.inOut',
                      onStart: () => {
                        gsap.fromTo(
                          `#SpeechBubbleInside_${side}`,
                          {
                            text: ' ',
                          },
                          {
                            text: '당연하지!',
                            duration: 0.5,
                            ease: 'power2.inOut',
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
      gsap.fromTo(
        `#DebateSideSDiv_${side}`,
        {
          x: '100vw',
        },
        {
          x: '2vw',
          duration: 1,
          delay: 0.7,
          ease: 'power2.inOut',
        }
      );
    } else {
      gsap.fromTo(
        `#DebateCharacterImgWrapper_${side}`,
        {
          x: '-100vw',
        },
        {
          x: '0vw',
          duration: 1,
          delay: 0.7,
          ease: 'power2.inOut',
          onComplete: () => {
            gsap.fromTo(
              `#DebateCharacterImg_${side}`,
              {
                scale: 0.8,
                opacity: 0,
              },
              {
                scale: 1,
                opacity: 1,
                duration: 0.3,
                delay: 0.2,
                ease: 'power2.inOut',
                onComplete: () => {
                  gsap.fromTo(
                    `#SpeechBubbleInside_${side}`,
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
                      delay: 0.8,
                      ease: 'power2.inOut',
                      onStart: () => {
                        gsap.fromTo(
                          `#SpeechBubbleInside_${side}`,
                          {
                            text: ' ',
                          },
                          {
                            text: '아니지!',
                            duration: 0.5,
                            ease: 'power2.inOut',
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
      gsap.fromTo(
        `#DebateSideSDiv_${side}`,
        {
          x: '-100vw',
        },
        {
          x: '-2vw',
          duration: 1,
          delay: 0.7,
          ease: 'power2.inOut',
        }
      );
    }
  }, []);

  return (
    <Container side={side}>
      <SDiv
        id={`DebateSideSDiv_${side}`}
        width="100%"
        height="79%"
        innerHeight="96%"
        borderRadius="15px"
        // backgroundColor={theme.color.white}
        // shadowColor={theme.color.base5}
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        boxShadowOffset="3px"
        textColor={theme.color.black}
        hoverAnimation={false}
        style={{
          marginTop: '20%',
        }}
      >
        <ViewArea side={side}>
          <TitleDiv>{side === 'right' ? '찬성파' : '반대파'}</TitleDiv>
          <CharacterDiv>
            <DebateCharacterImgWrapper id={`DebateCharacterImgWrapper_${side}`}>
              <SpeechBubble id={`SpeechBubbleInside_${side}`} />
              <DebateCharacterImg
                side={side}
                src={side === 'left' ? characterImageRight : characterImageLeft}
                id={`DebateCharacterImg_${side}`}
              />
            </DebateCharacterImgWrapper>
          </CharacterDiv>
          <ButtonDiv>
            <SDiv
              id={`DebateSideButtonJoin_${side}`}
              width="100%"
              height="100%"
              innerHeight="80%"
              borderRadius="15px"
              boxShadowOffset="3px"
              backgroundColor={theme.color.sub3}
              shadowColor={theme.color.sub3_shadow}
              textColor={theme.color.black}
              onClick={() => {
                setSelectedSide(side === 'right' ? true : false);
                navigate('/forum/weekly/day');
              }}
              hoverAnimation={false}
            >
              입장하기
            </SDiv>
          </ButtonDiv>
        </ViewArea>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 25%;
  height: 100%;
  position: fixed;
  ${(props) => (props.side === 'left' ? 'left: 0' : 'right: 0')};
  /* border: 1px solid ${(props) => props.theme.color.red}; */
`;

const DebateCharacterImgWrapper = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  /* border: 1px solid black; */
`;

const DebateCharacterImg = styled.img`
  /* width: 100%; */
  height: 60%;
  object-fit: cover;
  opacity: 0;
  /* transform: ${(props) => (props.side === 'left' ? '' : 'rotateY(180deg)')}; */
  transform: rotateY(180deg);
  margin-bottom: 10%;
  /* border: 1px solid red; */
`;

const SpeechBubble = styled.div`
  margin-bottom: 20px;
  padding: 0.5vw 1vw;
  background-color: ${(props) => props.theme.color.white};
  border-radius: 15px;
  font-size: clamp(8px, 1vw, 12px);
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
  outline: 0.15em solid ${(props) => props.theme.color.black};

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

const ButtonDiv = styled.div`
  width: 84%;
  height: 10%;
  margin-top: 5%;
  font-family: 'CookieRun-Regular';
  border-radius: 10px;
  justify-content: space-between;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const ViewArea = styled.div`
  width: 100%;
  height: 100%;
  position: absolute;
  flex-direction: column;
  top: 0;
  ${(props) => (props.side === 'left' ? 'padding-right: 10%;' : 'padding-left: 10%;')};
  ${(props) => (props.side === 'left' ? 'align-items: end;' : 'align-items: start;')};
  /* justify-content: center; */
  /* border: 2px solid ${(props) => props.theme.color.red}; */
`;

const TitleDiv = styled.div`
  width: 84%;
  height: 10%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 2vw, 30px);
  margin-top: 5%;
  margin-bottom: 5%;
  border-radius: 20px;
  background-color: ${(props) => props.theme.color.base3};
  background-color: ${(props) => props.theme.color.sub5};
  border: 2px solid ${(props) => props.theme.color.black};
`;

const CharacterDiv = styled.div`
  width: 84%;
  height: 65%;
  border-radius: 20px;
  background-color: ${(props) => props.theme.color.base3};
  background-color: ${(props) => props.theme.color.sub5};
  border: 2px solid ${(props) => props.theme.color.black};
`;

export default DebateSide;
