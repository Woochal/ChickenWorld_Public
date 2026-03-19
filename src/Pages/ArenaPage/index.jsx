import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { confirmEmailAPI, sendEmailAPI, signUpAPI } from '@/api/auth';
import { useNavigate, Outlet } from 'react-router-dom';

const ArenaPage = () => {
  return (
    <Container>
      <Outlet />
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  justify-content: center;
  align-items: center;
  /* background-color: ${(props) => props.theme.color.black}; */
  /* border: 1px solid black; */
`;

export default ArenaPage;
