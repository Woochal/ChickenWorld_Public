import React from 'react';
import styled from 'styled-components';
import SymbolBackground from '../../../../assets/images/symbol_background.png';
import Symbol_Left from '../../../../assets/images/symbol_left.png';
import Symbol_Right from '../../../../assets/images/symbol_right.png';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const LoadingAnimation = () => {
  useGSAP(() => {
    gsap.set('#ArenaSymbolBackgroundImg, #ArenaSymbol_LeftImg, #ArenaSymbol_RightImg', {
      xPercent: -50,
      yPercent: -50,
    });
    gsap.fromTo(
      '#ArenaSymbolBackgroundImg',
      {
        y: '-5vh',
        opacity: 0,
      },
      {
        y: 0,
        opacity: 1,
        duration: 0.5,
        delay: 1,
      }
    );
    gsap.fromTo(
      '#ArenaSymbol_LeftImg',
      {
        x: '2vw',
        y: '-3vh',
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.3,
        delay: 1.4,
      }
    );
    gsap.fromTo(
      '#ArenaSymbol_RightImg',
      {
        x: '-2vw',
        y: '-3vh',
        opacity: 0,
      },
      {
        x: 0,
        y: 0,
        opacity: 1,
        duration: 0.3,
        delay: 1.4,
      }
    );
    gsap.fromTo(
      '#ArenaLoadingText',
      {
        opacity: 0,
      },
      {
        opacity: 1,
        duration: 0.5,
        delay: 2,
        onComplete: () => {
          gsap.to('#ArenaLoadingAnimationContainer', {
            opacity: 0,
            duration: 0.5,
            delay: 1,
            ease: 'power1.inOut',
            onComplete: () => {
              gsap.set('#ArenaLoadingAnimationContainer', {
                display: 'none',
              });
            },
          });
        },
      }
    );
  }, []);

  return (
    <Container id="ArenaLoadingAnimationContainer">
      <SymbolBackgroundImg src={SymbolBackground} id="ArenaSymbolBackgroundImg" />
      <Symbol_LeftImg src={Symbol_Left} id="ArenaSymbol_LeftImg" />
      <Symbol_RightImg src={Symbol_Right} id="ArenaSymbol_RightImg" />
      <LoadingText id="ArenaLoadingText">후라이드 16강</LoadingText>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.9);
  z-index: 10000;
`;

const SymbolBackgroundImg = styled.img`
  position: fixed;
  top: 40%;
  left: 50%;
  height: 30vh;
  object-fit: cover;
`;

const Symbol_LeftImg = styled.img`
  position: fixed;
  top: 39%;
  left: 49%;
  height: 15vh;
  object-fit: cover;
`;

const Symbol_RightImg = styled.img`
  position: fixed;
  top: 39%;
  left: 51%;
  height: 15vh;
  object-fit: cover;
`;

const LoadingText = styled.div`
  width: 100%;
  position: fixed;
  top: 65%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 8vw, 80px);
  color: ${(props) => props.theme.color.white};
  font-family: 'CookieRun-Black';
`;
export default LoadingAnimation;
