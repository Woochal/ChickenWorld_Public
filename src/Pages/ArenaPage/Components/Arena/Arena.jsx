import React from 'react';
import styled from 'styled-components';
import Content from './Content';
import Selection from './Selection';
import LoadingAnimation from './LoadingAnimation';
const Arena = () => {
  return (
    <Container>
      <LoadingAnimation />
      <Content />
      <Selection />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  /* align-items: center; */
  color: ${(props) => props.theme.color.white};
  /* background-color: #000; */
`;

export default Arena;
