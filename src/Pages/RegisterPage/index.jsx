import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { confirmEmailAPI, sendEmailAPI, signUpAPI } from '@/api/auth';
import { useNavigate } from 'react-router-dom';

const Register = () => {
  const [registerData, setRegisterData] = useState({});
  const [validation, setValidation] = useState(false);
  const navigator = useNavigate();

  const emailRegEx =
    /^[A-Za-z0-9]([-_.]?[A-Za-z0-9])*@[A-Za-z0-9]([-_.]?[A-Za-z0-9])*\.[A-Za-z]{2,3}$/i;
  // const passwordRegEx = /^[A-Za-z0-9]{8,20}$/

  const userInputHandler = (e) => {
    setRegisterData({
      ...registerData,
      [e.target.name]: e.target.value,
    });
    // console.log("alert!");
  };

  const registerHandler = async () => {
    const response = await signUpAPI(registerData);
    console.log(response);
    response.text === 'true' ? navigator('/login') : console.log('회원가입 실패');
  };

  const checkUsernameHandler = async () => {
    const response = await sendEmailAPI(registerData.username);
    console.log(response);
  };

  const sendVerifyHandler = async () => {
    const response = await confirmEmailAPI(registerData);
    console.log(response);
  };

  useEffect(() => {
    if (emailRegEx.test(registerData.username)) {
      setValidation(true);
    } else {
      setValidation(false);
    }
  }, [registerData.username]);

  return (
    <Container>
      <RegisterDiv>
        <RegisterContent>
          <RegisterTitle>회원가입</RegisterTitle>
          <RegisterIDDiv>
            <RegisterIDLabel>이메일(아이디)</RegisterIDLabel>
            <RegisterIDBottomDiv>
              <RegisterIDInput name="username" onChange={userInputHandler}></RegisterIDInput>
              <IDCheckButtonDiv>
                {validation ? (
                  <IDCheckButton onClick={checkUsernameHandler}>인증</IDCheckButton>
                ) : (
                  <IDCheckButton
                    disabled={validation}
                    style={{ backgroundColor: '#EBDBA9', cursor: 'auto' }}
                  >
                    인증
                  </IDCheckButton>
                )}
              </IDCheckButtonDiv>
            </RegisterIDBottomDiv>
          </RegisterIDDiv>
          <RegisterVerifyDiv>
            <RegisterVerifyLabel>인증번호</RegisterVerifyLabel>
            <RegisterVerifyBottomDiv>
              <RegisterVerifyInput
                name="number"
                maxlength="6"
                onChange={userInputHandler}
              ></RegisterVerifyInput>
              <VerifyCheckButtonDiv>
                {registerData.number?.length !== 6 ? (
                  <VerifyCheckButton
                    disabled={true}
                    onClick={sendVerifyHandler}
                    style={{ backgroundColor: '#EBDBA9' }}
                  >
                    확인
                  </VerifyCheckButton>
                ) : (
                  <VerifyCheckButton onClick={sendVerifyHandler}>확인</VerifyCheckButton>
                )}
              </VerifyCheckButtonDiv>
            </RegisterVerifyBottomDiv>
          </RegisterVerifyDiv>
          <RegisterPWDiv>
            <RegisterPWLabel>비밀번호</RegisterPWLabel>
            <RegisterPWInput
              name="pw"
              type="password"
              onChange={userInputHandler}
            ></RegisterPWInput>
          </RegisterPWDiv>
          <RegisterPWDiv>
            <RegisterPWLabel>비밀번호 확인</RegisterPWLabel>
            <RegisterPWInput
              name="pw2"
              type="password"
              onChange={userInputHandler}
            ></RegisterPWInput>
          </RegisterPWDiv>
          <RegisterButtonDiv>
            <RegisterButton onClick={registerHandler}>회원가입</RegisterButton>
          </RegisterButtonDiv>
        </RegisterContent>
      </RegisterDiv>
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub};
  /* border: 1px solid black; */
`;

const RegisterDiv = styled.div`
  width: 260px;
  height: 570px;
  justify-content: center;
  align-items: center;
  border-radius: 7px;
  background-color: ${(props) => props.theme.color.white};
  border: 2px solid ${(props) => props.theme.color.main};
`;

const RegisterContent = styled.div`
  width: 180px;
  height: 480px;
  flex-direction: column;
  /* border: 1px solid black; */
`;

const RegisterTitle = styled.div`
  width: 180px;
  height: 70px;
  justify-content: center;
  align-items: center;
  font-size: 30px;
  /* border: 1px solid black; */
`;

const RegisterIDDiv = styled.div`
  width: 180px;
  height: 70px;
  flex-direction: column;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const RegisterIDLabel = styled.div`
  width: 180px;
  height: 20px;
  justify-content: start;
  /* border: 1px solid black; */
`;

const RegisterIDBottomDiv = styled.div`
  width: 180px;
  height: 40px;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const RegisterIDInput = styled.input`
  width: 80px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

const IDCheckButtonDiv = styled.div`
  width: 100px;
  height: 40px;
  align-items: end;
  /* border: 1px solid black; */
`;

const IDCheckButton = styled.button`
  width: 100%;
  height: 40px;
  justify-content: center;
  align-items: center;
  color: white;
  font-family: 'CookieRun-Regular';
  font-size: 16px;
  background-color: ${(props) => props.theme.color.main};
  cursor: pointer;
  border-radius: 7px;
  /* border: 1px solid black; */
`;

const RegisterPWDiv = styled.div`
  width: 180px;
  height: 70px;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 20px;
  /* border: 1px solid black; */
`;

const RegisterPWLabel = styled.div`
  width: 180px;
  height: 20px;
  justify-content: start;
  /* border: 1px solid black; */
`;

const RegisterPWInput = styled.input`
  width: 180px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

const RegisterVerifyDiv = styled.div`
  width: 180px;
  height: 70px;
  flex-direction: column;
  justify-content: space-between;
  margin-top: 20px;
  /* border: 1px solid black; */
`;

const RegisterVerifyLabel = styled.div`
  width: 180px;
  height: 20px;
  justify-content: start;
  /* border: 1px solid black; */
`;

const RegisterVerifyBottomDiv = styled.div`
  width: 180px;
  height: 40px;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const RegisterVerifyInput = styled.input`
  width: 100px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

const VerifyCheckButtonDiv = styled.div`
  width: 100px;
  height: 40px;
  align-items: end;
  /* border: 1px solid black; */
`;

const VerifyCheckButton = styled.div`
  width: 100%;
  height: 40px;
  justify-content: center;
  align-items: center;
  color: white;
  background-color: ${(props) => props.theme.color.main};
  border-radius: 7px;
  /* border: 1px solid black; */
`;

const RegisterButtonDiv = styled.div`
  width: 180px;
  height: 70px;
  align-items: end;
  /* border: 1px solid black; */
`;

const RegisterButton = styled.div`
  width: 100%;
  height: 50px;
  justify-content: center;
  align-items: center;
  color: white;
  background-color: ${(props) => props.theme.color.main};
  border-radius: 7px;
  cursor: pointer;
  /* border: 1px solid black; */
`;

export default Register;
