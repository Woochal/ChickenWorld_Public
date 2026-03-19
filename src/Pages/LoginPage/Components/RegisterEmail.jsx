import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { confirmEmailAPI, sendEmailAPI, signUpAPI, loginAPI } from '@/api/auth';
import { useNavigate } from 'react-router-dom';
import SDiv from '../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { userDataRecoil } from '../../../Atom/UserDataAtom';
import { useRecoilState } from 'recoil';
import { isLoggedInRecoil } from '../../../Atom/LoginAtom';
import LoadingSpinner from '../../../components/common/LoadingSpinner';

const RegisterEmail = ({ setEmailSelected }) => {
  const [registerData, setRegisterData] = useState({
    username: '',
    number: '',
    pw: '',
    pw2: '',
  });
  const [validation, setValidation] = useState(false);
  const [check, setCheck] = useState(false);
  const [infoText, setInfoText] = useState('이메일을 확인해주세요');
  const [infoNumberText, setInfoNumberText] = useState('인증이 완료되었습니다');
  const [userData, setUserData] = useRecoilState(userDataRecoil);
  const [loggedIn, setLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [loading, setLoading] = useState(false);

  const navigator = useNavigate();
  const theme = useTheme();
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
    if (registerData.pw2 !== registerData.pw) {
      document.getElementById('pw2-check-info').style.opacity = 1;
      return;
    }

    const response = await signUpAPI(registerData);
    // console.log(response);

    if (response.text === 'true') {
      const loginResponse = await loginAPI(registerData);
      if (loginResponse === 0) {
        alert('로그인 실패');
      } else {
        setLoggedIn(true);
        setUserData({ ...userData, isAdmin: response.role === 'ROLE_ADMIN' });
        // console.log("userId : " + response.userId, "isAdmin : " + response.role)
        navigator('/home');
      }
    } else {
      alert('회원가입 실패');
    }
  };

  const checkUsernameHandler = async () => {
    setLoading(true);
    const response = await sendEmailAPI(registerData.username);
    setLoading(false);
    if (response.text === 'false') {
      document.getElementById('id-check-info').style.opacity = 1;
      setInfoText('이미 등록된 계정입니다.');
    } else {
      document.getElementById('id-check-info').style.opacity = 1;
      setInfoText('이메일을 확인해주세요');
    }
  };

  const sendVerifyHandler = async () => {
    const response = await confirmEmailAPI(registerData);
    if (response.text === 'false') {
      document.getElementById('verify-check-info').style.opacity = 1;
      setInfoNumberText('인증번호가 올바르지 않습니다.');
    } else {
      document.getElementById('verify-check-info').style.opacity = 1;
      setInfoNumberText('인증이 완료되었습니다.');
    }
  };

  useEffect(() => {
    if (emailRegEx.test(registerData.username)) {
      setValidation(true);
    } else {
      setValidation(false);
    }
  }, [registerData.username]);

  useEffect(() => {
    if (
      emailRegEx.test(registerData.username) &&
      registerData.number.length === 6 &&
      registerData.pw.length > 0 &&
      registerData.pw2.length > 0
    ) {
      setCheck(true);
    } else {
      setCheck(false);
    }
  }, [registerData]);

  return (
    <Container id="register-email">
      <RegisterContent>
        <RegisterTitle>이메일로 발급받기</RegisterTitle>
        <RegisterIDDiv>
          <RegisterIDLabel>이메일(아이디)</RegisterIDLabel>
          <RegisterIDBottomDiv>
            <RegisterIDInput name="username" onChange={userInputHandler}></RegisterIDInput>
            <IDCheckButtonDiv>
              {validation ? (
                <SDiv
                  width="100%"
                  height="39px"
                  innerHeight="85%"
                  backgroundColor={theme.color.main}
                  shadowColor={theme.color.main_dark}
                  textColor={theme.color.white}
                  outline="2px"
                  boxShadowOffset="3px"
                  borderRadius="10px"
                  hoverAnimation={false}
                  onClick={checkUsernameHandler}
                >
                  {loading ? (
                    <LoadingSpinner width="15px" height="15px" borderSize="2px" />
                  ) : (
                    '인증'
                  )}
                </SDiv>
              ) : (
                <SDiv
                  width="100%"
                  height="39px"
                  innerHeight="85%"
                  backgroundColor="#EBDBA9"
                  shadowColor="#ac9f79"
                  textColor={theme.color.white}
                  outline="2px"
                  boxShadowOffset="3px"
                  borderRadius="10px"
                  hoverAnimation={false}
                  disabled={true}
                >
                  인증
                </SDiv>
              )}
            </IDCheckButtonDiv>
          </RegisterIDBottomDiv>
          <InfoLabel id="id-check-info">{infoText}</InfoLabel>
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
                <SDiv
                  width="100%"
                  height="39px"
                  innerHeight="85%"
                  backgroundColor="#EBDBA9"
                  shadowColor="#ac9f79"
                  textColor={theme.color.white}
                  outline="2px"
                  boxShadowOffset="3px"
                  borderRadius="10px"
                  hoverAnimation={false}
                  disabled={true}
                >
                  확인
                </SDiv>
              ) : (
                <SDiv
                  width="100%"
                  height="39px"
                  innerHeight="85%"
                  backgroundColor={theme.color.main}
                  shadowColor={theme.color.main_dark}
                  textColor={theme.color.white}
                  outline="2px"
                  boxShadowOffset="3px"
                  borderRadius="10px"
                  hoverAnimation={false}
                  onClick={sendVerifyHandler}
                >
                  확인
                </SDiv>
              )}
            </VerifyCheckButtonDiv>
          </RegisterVerifyBottomDiv>
          <InfoLabel id="verify-check-info">{infoNumberText}</InfoLabel>
        </RegisterVerifyDiv>
        <RegisterPWDiv>
          <RegisterPWLabel>비밀번호</RegisterPWLabel>
          <RegisterPWInput name="pw" type="password" onChange={userInputHandler}></RegisterPWInput>
          <InfoLabel id="pw-check-info">비밀번호가 일치하지 않습니다.</InfoLabel>
        </RegisterPWDiv>
        <RegisterPWDiv>
          <RegisterPWLabel>비밀번호 확인</RegisterPWLabel>
          <RegisterPWInput name="pw2" type="password" onChange={userInputHandler}></RegisterPWInput>
          <InfoLabel id="pw2-check-info">비밀번호가 일치하지 않습니다.</InfoLabel>
        </RegisterPWDiv>
        <RegisterButtonDiv>
          <SDiv
            width="125px"
            height="40px"
            innerHeight="80%"
            backgroundColor={theme.color.base3}
            shadowColor={theme.color.base4}
            textColor={theme.color.black}
            outline="2.5px"
            boxShadowOffset="5px"
            borderRadius="10px"
            hoverAnimation={false}
            onClick={setEmailSelected}
          >
            돌아가기
          </SDiv>
          {check ? (
            <SDiv
              width="125px"
              height="40px"
              innerHeight="80%"
              backgroundColor={theme.color.main}
              shadowColor={theme.color.main_dark}
              textColor={theme.color.white}
              outline="2.5px"
              boxShadowOffset="5px"
              borderRadius="10px"
              hoverAnimation={false}
              onClick={registerHandler}
            >
              발급받기
            </SDiv>
          ) : (
            <SDiv
              width="125px"
              height="40px"
              innerHeight="80%"
              backgroundColor="#EBDBA9"
              shadowColor="#ac9f79"
              textColor={theme.color.white}
              outline="2.5px"
              boxShadowOffset="5px"
              borderRadius="10px"
              hoverAnimation={false}
              disabled={true}
            >
              발급받기
            </SDiv>
          )}
        </RegisterButtonDiv>
      </RegisterContent>
    </Container>
  );
};

const Container = styled.div`
  display: none;
  opacity: 0;
  width: 260px;
  height: 455px;
  justify-content: center;
  /* align-items: center; */
  /* border: 1px solid black; */
`;

const RegisterContent = styled.div`
  width: 260px;
  height: 455px;
  flex-direction: column;
  justify-content: center;
  /* align-items: center; */
  /* border: 1px solid black; */
`;

const RegisterTitle = styled.div`
  justify-content: center;
  font-size: 26px;
  margin-bottom: 20px;
  /* border: 1px solid black; */
`;

const RegisterIDDiv = styled.div`
  width: 260px;
  height: 80px;
  flex-direction: column;
  /* border: 1px solid black; */
`;

const RegisterIDLabel = styled.div`
  height: 20px;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* border: 1px solid black; */
`;

const RegisterIDBottomDiv = styled.div`
  height: 40px;
  margin-top: 5px;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const RegisterIDInput = styled.input`
  width: 180px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  padding-left: 10px;
  /* border: 1px solid black; */
`;

const IDCheckButtonDiv = styled.div`
  width: 70px;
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
  height: 80px;
  flex-direction: column;
  margin-top: 10px;
  /* border: 1px solid black; */
`;

const RegisterPWLabel = styled.div`
  width: 260px;
  height: 20px;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* border: 1px solid black; */
`;

const RegisterPWInput = styled.input`
  width: 260px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  padding-left: 10px;
  margin-top: 5px;
  /* border: 1px solid black; */
`;

const RegisterVerifyDiv = styled.div`
  height: 80px;
  flex-direction: column;
  margin-top: 10px;
  /* border: 1px solid black; */
`;

const RegisterVerifyLabel = styled.div`
  height: 20px;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* border: 1px solid black; */
`;

const RegisterVerifyBottomDiv = styled.div`
  width: 260px;
  height: 40px;
  margin-top: 5px;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const RegisterVerifyInput = styled.input`
  width: 180px;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  padding-left: 10px;
  /* border: 1px solid black; */
`;

const VerifyCheckButtonDiv = styled.div`
  width: 70px;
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
  cursor: pointer;
  /* border: 1px solid black; */
`;

const RegisterButtonDiv = styled.div`
  width: 260px;
  height: 60px;
  justify-content: space-between;
  align-items: end;
  /* border: 1px solid black; */
`;

const RegisterButton = styled.div`
  width: 125px;
  height: 40px;
  justify-content: center;
  align-items: center;
  color: white;
  background-color: ${(props) => props.theme.color.main};
  border-radius: 7px;
  cursor: pointer;
  /* border: 1px solid black; */
`;

const ReturnButton = styled.div`
  width: 125px;
  height: 40px;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.base3};
  border-radius: 7px;
  cursor: pointer;
  /* border: 1px solid black; */
`;

const InfoLabel = styled.div`
  opacity: 0;
  height: 15px;
  /* justify-content: center; */
  align-items: center;
  padding-left: 5px;
  font-size: 10px;
  color: ${(props) => props.theme.color.main};
  /* border: 1px solid black; */
`;

export default RegisterEmail;
