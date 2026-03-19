import React, { useEffect } from 'react';
import styled from 'styled-components';
import ID from '../../assets/images/ID_Card_Small.png';
import SDiv from './SDiv';
import { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useNavigate } from 'react-router-dom';
import { createPortal } from 'react-dom';

const Modal = ({
  isOpen,
  setIsOpen,
  children,
  height = '30vh',
  width = '60vh',
  buttonHeight = '30%',
  buttonTextLeft = '돌아가기',
  buttonTextRight = '로그인',
  buttonTextRightOnClick,
  buttonRightValidation = true,
}) => {
  const theme = useTheme();

  const navigate = useNavigate();

  const componentId = `modal-${Math.random().toString(36).substr(2, 9)}`;

  useEffect(() => {
    if (isOpen) {
      gsap.fromTo(
        `#${componentId}`,
        {
          scale: 0.7,
          // y: 1000,
        },
        {
          duration: 0.2,
          scale: 1.05,
          onComplete: function () {
            gsap.to(`#${componentId}`, {
              duration: 0.15,
              scale: 1,
            });
          },
          // y: 0,
        }
      );
    }
  }, [isOpen]);

  const handleBackgroundClick = (e) => {
    if (e.target === e.currentTarget) {
      setIsOpen(false);
    }
  };

  const handleRightClick = buttonTextRightOnClick || (() => navigate('/login'));

  // 부모 요소에 제한받지 않고 항상 전체화면에 모달을 띄울 수 있다!!
  return createPortal(
    <Container onClick={handleBackgroundClick}>
      <SDiv
        width={width}
        height={height}
        innerHeight="94%"
        shadowColor={theme.color.base5}
        outline="3px"
        boxShadowOffset="8px"
        id={componentId}
      >
        <TextDiv>
          {/* <img src={ID} style={{width: "35vh", height: "35vh", objectFit: "cover", marginTop: "20px", marginBottom: "10px"}}/> */}
          {children}
        </TextDiv>
        <ButtonDiv height={buttonHeight}>
          <SDiv
            width="45%"
            height="7vh"
            innerHeight="80%"
            backgroundColor={theme.color.base3}
            shadowColor={theme.color.base5}
            outline="2.5px"
            boxShadowOffset="5px"
            onClick={() => setIsOpen(false)}
            color="black"
            children={buttonTextLeft}
          />
          <SDiv
            width="45%"
            height="7vh"
            innerHeight="80%"
            backgroundColor={theme.color.main}
            shadowColor={theme.color.main_dark}
            textColor="white"
            outline="2.5px"
            boxShadowOffset="5px"
            onClick={buttonRightValidation ? handleRightClick : null}
            children={buttonTextRight}
          />
        </ButtonDiv>
      </SDiv>
    </Container>,
    document.body
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  background-color: rgba(0, 0, 0, 0.5);
  position: fixed;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  justify-content: center;
  align-items: center;
  z-index: 1000;
`;

const TextDiv = styled.div`
  width: 100%;
  flex-grow: 1;
  background-color: none;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  padding-top: 20px;
  /* border: 2px solid black; */
`;

const ButtonDiv = styled.div`
  width: 70%;
  height: ${(props) => props.height};
  margin-bottom: 2vh;
  background-color: none;
  justify-content: space-between;
  align-items: center;
  /* border: 2px solid red; */
`;

export default Modal;
