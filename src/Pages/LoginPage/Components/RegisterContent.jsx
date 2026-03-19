import styled, { useTheme } from 'styled-components';
import { useNavigate } from 'react-router-dom';
import SDiv from '../../../components/common/SDiv';
import RegisterSelect from './RegisterSelect';
import RegisterEmail from './RegisterEmail';
import { useState } from 'react';
import gsap from 'gsap';

const RegisterContent = ({ onSwitchMode }) => {
  const [isEmailSelected, setIsEmailSelected] = useState(false);

  const handleEmailSelected = () => {
    if (!isEmailSelected) {
      gsap.to('#register-select, #account-div', {
        opacity: 0,
        display: 'none',
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.to('#register-email, #account-div', {
            opacity: 1,
            display: 'flex',
            duration: 0.5,
            ease: 'power2.inOut',
          });
        },
      });
    } else {
      gsap.to('#register-email, #account-div', {
        opacity: 0,
        display: 'none',
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.to('#register-select, #account-div', {
            opacity: 1,
            display: 'flex',
            duration: 0.5,
            ease: 'power2.inOut',
          });
        },
      });
    }
    setIsEmailSelected(!isEmailSelected);
  };

  return (
    <RegisterContentDiv id="register-content">
      <RegisterSelect setEmailSelected={handleEmailSelected} />
      <RegisterEmail setEmailSelected={handleEmailSelected} />
      <AccountDiv id="account-div">
        <AccountTextDiv>이미 시민권이 있으신가요?</AccountTextDiv>
        <RegisterDiv onClick={onSwitchMode}>로그인</RegisterDiv>
      </AccountDiv>
    </RegisterContentDiv>
  );
};

const RegisterContentDiv = styled.div`
  display: none;
  opacity: 0;
  width: 260px;
  /* height: 430px; */
  flex-direction: column;
  /* justify-content: space-between; */
  /* border: 1px solid black; */
`;

const AccountDiv = styled.div`
  width: 260px;
  height: 30px;
  /* margin-top: 10px; */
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

export default RegisterContent;
