import React from 'react';
import styled from 'styled-components';
import MoneyLine from './Components/MoneyLine';
import DebateContent from './Components/DebateContent';
import backgroundImage from '../../../../assets/images/agora_inside_background.png';
import DebateSide from './Components/DebateSide';
import { useQuery } from '@tanstack/react-query';
import { getDebateUserDataAPI } from '@/api/forum';

const WeeklyForum = () => {
  return (
    <Container>
      <BackgroundImg src={backgroundImage} />
      <DebateSide side="left" />
      <DebateContent />
      <DebateSide side="right" />
      <MoneyLine />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.sub5};
`;

const BackgroundImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  left: 0;
`;

export default WeeklyForum;
