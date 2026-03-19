import React from 'react';
import styled from 'styled-components';
import ArgumentList from './Components/argument/ArgumentList';
import { useState } from 'react';
import backgroundImage from '../../../../../../assets/images/agora_inside_background.png';
import SideDescription from './Components/SideDescription';
import { useNavigate } from 'react-router-dom';
import SDiv from '../../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
const ForumInternal = () => {
  const [viewType, setViewType] = useState(false);
  const navigate = useNavigate();
  const theme = useTheme();
  return (
    <Container>
      <BackgroundImage src={backgroundImage} />
      <GoBackButton id="ForumInternalGoBackButton">
        <SDiv
          width="100%"
          height="100%"
          innerHeight="80%"
          borderRadius="10px"
          backgroundColor={theme.color.sub4}
          shadowColor={theme.color.sub_dark_shadow}
          hoverAnimation={false}
          onClick={() => navigate(-1)}
          style={{
            cursor: 'pointer',
          }}
        >
          <div
            style={{
              paddingRight: '0.5vw',
            }}
          >
            &lt;&nbsp; 뒤로가기
          </div>
        </SDiv>
      </GoBackButton>
      {!viewType ? (
        <SideDescription viewType={viewType} setViewType={setViewType} />
      ) : (
        <ArgumentList viewType={viewType} setViewType={setViewType} />
      )}
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  /* justify-content: center; */
  align-items: center;
  z-index: 1;
  /* border: 1px solid red; */
`;

const BackgroundImage = styled.img`
  width: 100%;
  height: 100%;
  position: absolute;
  top: 0;
  left: 0;
  z-index: 0;
`;

const GoBackButton = styled.div`
  width: 10%;
  height: 8%;
  position: absolute;
  top: 90px;
  left: 10%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

export default ForumInternal;
