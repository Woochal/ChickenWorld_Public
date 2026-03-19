import { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import SDiv from '../../../components/common/SDiv';
import IDCard from '../../../assets/images/ID_Card_Medium_Straight.png';
import Inspector from '../../../assets/images/inspector2.png';
import gsap from 'gsap';
import LoginContent from './LoginContent';
import { useGSAP } from '@gsap/react';
import RegisterContent from './RegisterContent';

const LoginBox = () => {
  const [isRegister, setIsRegister] = useState(false);
  const theme = useTheme();

  const handleRegisterClick = () => {
    gsap.to('#login-content-left, #login-content-right', {
      x: !isRegister ? 480 : 0,
      duration: 1,
      ease: 'power2.inOut',
    });
    gsap.to('#login-content-left-image', {
      x: !isRegister ? 400 : 0,
      opacity: 1,
      duration: 1,
      ease: 'power2.inOut',
    });

    // gsap.to("#login-content, #register-content", {
    //   opacity: 0,
    //   duration: 0.5,
    //   onComplete: () => {
    //     if(isRegister){
    //           gsap.to("#register-content", {
    //             opacity: 0,
    //             display: "none",
    //             duration: 0.5,
    //             onComplete: () => {
    //                 gsap.to("#login-content", {
    //                     opacity: 1,
    //                     display: "flex",
    //                     duration: 0.5,
    //                     ease: "power2.inOut",
    //                   })
    //             }
    //           })
    //     }
    //     else{
    //         gsap.to("#login-content", {
    //             opacity: 0,
    //             display: "none",
    //             duration: 0.5,
    //             onComplete: () => {
    //                 gsap.to("#register-content", {
    //                     opacity: 1,
    //                     display: "flex",
    //                     duration: 0.5,
    //                     ease: "power2.inOut",
    //                   })
    //             }
    //           })
    //     }
    //   },
    //   ease: "power2.inOut",
    // })

    if (isRegister) {
      gsap.to('#register-content', {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.set('#register-content', { display: 'none' });
          // gsap.set("#login-content", { display: "flex" });
          gsap.to('#login-content', {
            display: 'flex',
            opacity: 1,
            duration: 0.5,
            delay: 0.2,
            ease: 'power2.inOut',
          });
        },
      });
    } else {
      gsap.to('#login-content', {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          gsap.set('#login-content', { display: 'none' });
          // gsap.set("#register-content", { display: "flex" });
          gsap.to('#register-content', {
            display: 'flex',
            opacity: 1,
            duration: 0.5,
            delay: 0.2,
            ease: 'power2.inOut',
          });
        },
      });
    }

    setIsRegister((prev) => !prev);
  };

  useGSAP(() => {
    gsap.fromTo(
      '#login-box',
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1.03,
        duration: 0.3,
        ease: 'power2.out',
        onComplete: () => {
          gsap.to('#login-box', {
            scale: 1,
            duration: 0.2,
            ease: 'power2.out',
          });
        },
      }
    );
  }, []);

  return (
    <SDiv
      id="login-box"
      width="840px"
      height="600px"
      innerHeight="96%"
      backgroundColor={theme.color.base3}
      shadowColor={theme.color.base5}
      outline="2.5px"
      boxShadowOffset="10px"
      childrenFlexDirection="row"
      style={{ overflow: 'hidden', position: 'relative' }}
    >
      <LoginLeftImageDiv id="login-content-left-image">
        <LoginRightImg src={IDCard} />
      </LoginLeftImageDiv>
      <LoginContentDiv id="login-content-left">
        <RegisterContent onSwitchMode={handleRegisterClick} />
        <LoginContent onSwitchMode={handleRegisterClick} />
      </LoginContentDiv>
      <LoginRightDiv id="login-content-right">
        <LoginRightImg src={Inspector} />
      </LoginRightDiv>
    </SDiv>
  );
};

const LoginContentDiv = styled.div`
  width: 360px;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border-radius: 20px; */
  background-color: ${(props) => props.theme.color.white};
  /* border-right: 2px solid ${(props) => props.theme.color.black}; */
  outline: 2px solid ${(props) => props.theme.color.black};
  /* border: 2px solid ${(props) => props.theme.color.main}; */
`;

const LoginRightDiv = styled.div`
  width: 480px;
  height: 65%;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  /* border-left: 2px solid ${(props) => props.theme.color.black}; */
  /* background-color: ${(props) => props.theme.color.white}; */
  /* border: 2px solid ${(props) => props.theme.color.main}; */
`;

const LoginRightImg = styled.img`
  /* width: 100%; */
  height: 100%;
  object-fit: cover;
  /* border: 1px solid black; */
`;

const LoginRightImg_M = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  margin-bottom: 110px;
  margin-right: 20px;
  /* border: 1px solid black; */
`;

const LoginLeftImageDiv = styled.div`
  position: absolute;
  left: -400px;
  width: 480px;
  height: 580px;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  /* border-left: 2px solid ${(props) => props.theme.color.black}; */
  opacity: 0;
  /* background-color: ${(props) => props.theme.color.white}; */
  /* border: 2px solid ${(props) => props.theme.color.main}; */
`;

export default LoginBox;
