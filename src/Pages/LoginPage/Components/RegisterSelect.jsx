import React from 'react';
import styled from 'styled-components';
import SDiv from '../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';

const RegisterSelect = ({ setEmailSelected }) => {
  const theme = useTheme();
  const navigator = useNavigate();

  const googleRegisterHandler = () => {
    window.location.href = `${import.meta.env.VITE_DEV_URL_FILE}/oauth2/authorization/google`;
  };

  return (
    <Container id="register-select">
      <RegisterTitle id="register-title">
        처음 오셨나요?
        <RegisterSubTitle>시민권을 발급받으세요!</RegisterSubTitle>
      </RegisterTitle>
      <SizedBox />
      <ButtonDiv>
        <SDiv
          width="100%"
          height="40px"
          innerHeight="80%"
          textColor={theme.color.white}
          backgroundColor={theme.color.main_bright}
          shadowColor={theme.color.main_dark}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          borderRadius="10px"
          hoverAnimation={false}
          onClick={() => {
            setEmailSelected(true);
          }}
        >
          이메일로 발급받기
        </SDiv>
        <SDiv
          width="100%"
          height="40px"
          innerHeight="80%"
          textColor={theme.color.black}
          backgroundColor={theme.color.white}
          shadowColor={theme.color.base4}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          borderRadius="10px"
          hoverAnimation={false}
          onClick={googleRegisterHandler}
        >
          Google로 발급받기
        </SDiv>
      </ButtonDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 260px;
  height: 400px;
  flex-direction: column;
  /* border: 1px solid black; */
`;

const RegisterTitle = styled.div`
  width: 260px;
  height: 80px;
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 35px;
  /* font-family: "CookieRun-Bold"; */
  font-size: 30px;
  /* border: 1px solid black; */
`;

const RegisterSubTitle = styled.div`
  width: 260px;
  height: 30px;
  justify-content: center;
  align-items: end;
  /* font-family: "CookieRun-Bold"; */
  font-size: ${(props) => props.theme.fontSizes.TextS};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid black; */
`;

const ButtonDiv = styled.div`
  width: 260px;
  height: 95px;
  flex-direction: column;
  justify-content: space-between;
  align-items: end;
  margin-top: 10px;
  /* border: 1px solid black; */
`;

const SizedBox = styled.div`
  /* display: none; */
  /* opacity: 0; */
  width: 260px;
  height: 170px;
  /* border: 1px solid black; */
`;

export default RegisterSelect;
