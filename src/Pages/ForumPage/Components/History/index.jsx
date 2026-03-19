import React from 'react';
import styled from 'styled-components';
import backgroundImage from '../../../../assets/images/agora_inside_background.png';
import HistoryContent from './Components/HistoryContent';

const History = () => {
  return (
    <Container>
      <HistoryContent />
      <BackgroundImg src={backgroundImage} />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
`;

const BackgroundImg = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  position: absolute;
  z-index: 0;
`;

export default History;
