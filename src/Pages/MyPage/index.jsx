import { useEffect, useState } from 'react';
import styled from 'styled-components';
import Profile from './Components/Profile';
import TopMenu from './Components/TopMenu';
import { Outlet } from 'react-router-dom';
import SDiv from '../../components/common/SDiv';
import { useTheme } from 'styled-components';

const MyPage = () => {
  const theme = useTheme();

  return (
    <Container>
      <SDiv
        width="500px"
        height="650px"
        innerHeight="96%"
        backgroundColor={theme.color.white}
        shadowColor={theme.color.base5}
        textColor={theme.color.black}
        textSize="1.1rem"
        outline="2.5px"
        boxShadowOffset="15px"
        overflow="visible"
        style={{ marginTop: '70px' }}
      >
        <ContentDiv>
          {/* <Profile /> */}
          {/* <TopMenu /> */}
          <Outlet />
        </ContentDiv>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub};
  /* border: 1px solid black; */
`;

const ContentDiv = styled.div`
  width: 100%;
  /* height: auto; */
  flex-grow: 1;
  flex-direction: column;
  align-items: center;
  border-radius: 20px;
  /* border: 1px solid black; */
`;

export default MyPage;
