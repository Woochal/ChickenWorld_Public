// import { useEffect, useState } from "react";
import styled from 'styled-components';
import ChickenList from './ChickenList';
import gsap from 'gsap';
import { useEffect } from 'react';
import ChickenInfo from './ChickenInfo';

const BookContainer = () => {
  // 시작 애니메이션
  useEffect(() => {
    gsap.to('#content', {
      delay: 2.8,
      duration: 0.5,
      opacity: 1,
      x: 0,
      ease: 'power1.inOut',
    });
  }, []);

  return (
    <Container id="content">
      <ContentDiv>
        <LeftPageDiv>
          <ChickenInfo />
        </LeftPageDiv>
        <RightPageDiv>
          <ChickenList />
        </RightPageDiv>
      </ContentDiv>
    </Container>
  );
};

const Container = styled.div`
  flex-direction: column;
  position: absolute;
  /* top: calc(50vh + 35px); */
  /* left: 50%; */
  /* transform: translate(-50%,-50%); */
  width: 100%;
  /* height: calc(100vh - 70px); */
  height: 100%;
  max-height: 1080px;
  min-height: 700px;
  justify-content: center;
  align-items: center;
  opacity: 0;
  /* border: 1px solid red;  */
`;

const ContentDiv = styled.div`
  /* width: 65.3%; */
  height: 75.9%;
  aspect-ratio: 16 / 10.14;
  justify-content: space-between;
  align-items: center;
  margin-top: 8.1vh;
  /* border: 1px solid red;  */
`;

const LeftPageDiv = styled.div`
  width: 49.7%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};

  /* border: 1px solid red;  */
`;

const RightPageDiv = styled.div`
  width: 49.7%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.black};
  /* border: 1px solid red;  */
`;

export default BookContainer;
