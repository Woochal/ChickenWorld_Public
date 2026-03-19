import { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import { loginAPI } from '@/api/auth';
import { useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { isLoggedInRecoil } from '../../../Atom/LoginAtom';
import { userDataRecoil } from '../../../Atom/UserDataAtom';
import SDiv from '../../../components/common/SDiv';
import { useQueryClient } from '@tanstack/react-query';
const LoginContent = ({ onSwitchMode }) => {
  const [loginData, setLoginData] = useState({});
  const [, setLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [userData, setUserData] = useRecoilState(userDataRecoil);
  const [loginError, setLoginError] = useState(false);
  const queryClient = useQueryClient();
  const theme = useTheme();

  const navigator = useNavigate();

  const userInputHandler = (e) => {
    setLoginData({
      ...loginData,
      [e.target.name]: e.target.value,
    });
  };

  const loginHandler = async () => {
    const response = await loginAPI(loginData);

    if (response === 0) {
      // snack bar 등으로 비밀번호 틀렸다는 걸 알려주기!
      setLoginError(true);
      console.log(response);
    } else {
      setLoggedIn(true);
      setUserData({ ...userData, isAdmin: response.role === 'ROLE_ADMIN' });
      // console.log("userId : " + response.userId, "isAdmin : " + response.role)
      queryClient.resetQueries();
      navigator('/home');
    }
  };

  const googleLoginHandler = () => {
    window.location.href = `${import.meta.env.VITE_DEV_URL_FILE}/oauth2/authorization/google`;
  };

  return (
    <LoginContentDiv id="login-content">
      <LoginTitle id="login-title">
        입국을 환영해요!
        <LoginSubTitle>시민권을 제출해주세요</LoginSubTitle>
      </LoginTitle>
      <LoginEmailDiv>
        <LoginEmailLabel>이메일</LoginEmailLabel>
        <LoginEmailInput name="username" onChange={userInputHandler} />
      </LoginEmailDiv>
      <LoginPWDiv>
        <LoginPWLabel>비밀번호</LoginPWLabel>
        <LoginPWInput name="pw" type="password" onChange={userInputHandler} />
      </LoginPWDiv>
      <LoginErrorDiv>{loginError && '이메일 또는 비밀번호를 확인해주세요!'}</LoginErrorDiv>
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
          onClick={loginHandler}
        >
          로그인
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
          onClick={googleLoginHandler}
        >
          구글 로그인
        </SDiv>
      </ButtonDiv>
      <AccountDiv>
        <AccountTextDiv>아직 시민권이 없으신가요?</AccountTextDiv>
        <RegisterDiv onClick={onSwitchMode}>발급받기</RegisterDiv>
      </AccountDiv>
    </LoginContentDiv>
  );
};

const LoginContentDiv = styled.div`
  width: 260px;
  height: 430px;
  flex-direction: column;
  /* border: 1px solid black; */
`;

const LoginTitle = styled.div`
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

const LoginSubTitle = styled.div`
  width: 260px;
  height: 30px;
  justify-content: center;
  align-items: end;
  /* font-family: "CookieRun-Bold"; */
  font-size: ${(props) => props.theme.fontSizes.TextS};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid black; */
`;

const LoginEmailDiv = styled.div`
  width: 260px;
  height: 65px;
  flex-direction: column;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const LoginEmailLabel = styled.div`
  width: 260px;
  height: 20px;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  justify-content: start;
  /* border: 1px solid black; */
`;

const LoginEmailInput = styled.input`
  width: 260px;
  height: 40px;
  border-radius: 10px;
  padding-left: 10px;
  outline-color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

const LoginPWDiv = styled.div`
  width: 260px;
  height: 65px;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 10px;
  /* border: 1px solid black; */
`;

const LoginPWLabel = styled.div`
  width: 260px;
  height: 20px;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* border: 1px solid black; */
`;

const LoginPWInput = styled.input`
  width: 260px;
  height: 40px;
  border-radius: 10px;
  padding-left: 10px;
  outline-color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

const LoginErrorDiv = styled.div`
  width: 260px;
  height: 20px;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.main};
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

const AccountDiv = styled.div`
  width: 260px;
  height: 30px;
  margin-top: 10px;
  justify-content: center;
  /* border: 1px solid black; */
`;

const AccountTextDiv = styled.div`
  width: 160px;
  height: 30px;
  align-items: end;
  /* justify-content: center; */
  /* margin-right: 5px; */
  font-size: 14px;
  /* font-family: "SUIT";
font-weight: 400; */
  /* border: 1px solid black; */
`;

const RegisterDiv = styled.div`
  /* width: 50px; */
  height: 30px;
  justify-content: center;
  align-items: end;
  font-size: 14px;
  color: ${(props) => props.theme.color.main};
  border-bottom: 1px solid ${(props) => props.theme.color.main};
  cursor: pointer;
  /* border: 1px solid black; */
`;

export default LoginContent;
