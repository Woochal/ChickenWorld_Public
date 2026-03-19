import React from 'react';
import styled from 'styled-components';
import Background from './Background';
import LeaderBoard from './LeaderBoard';

const ArenaLobby = () => {
  return (
    <Container>
      <Background />
      <LeaderBoard />
    </Container>
  );
};

const Container = styled.div`
  width: 100vw;
  height: 100vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
`;

export default ArenaLobby;
