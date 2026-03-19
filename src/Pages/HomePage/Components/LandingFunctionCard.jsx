import { useState, useEffect } from 'react';
import styled, { useTheme } from 'styled-components';
import SDiv from '../../../components/common/SDiv';
import SDivDown from '../../../components/common/SDivDown';
import { Canvas } from '@react-three/fiber';
import { PerspectiveCamera } from '@react-three/drei';
import arrow from '../../../assets/images/arrow_black.png';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
const LandingFunctionCard = ({
  id,
  children,
  url,
  title,
  description,
  hoverDescription,
  currentSection,
}) => {
  const theme = useTheme();
  const navigate = useNavigate();

  const [isHover, setIsHover] = useState(false);
  const [isActive, setIsActive] = useState(false);

  useGSAP(() => {
    const yTarget = isHover ? -10 : 0;
    const xTarget = isHover ? 0 : -36;
    const arrowOpacity = isHover ? 1 : 0;
    const wrapperOpacity = isHover ? 1 : 0;

    gsap.to(`#${id}SDiv`, { y: yTarget, duration: 0.3, ease: 'power1.out' });
    gsap.to(`#${id}Title`, { x: xTarget, duration: 0.3, ease: 'power1.out' });
    gsap.to(`#${id}ArrowImg`, { opacity: arrowOpacity, duration: 0.05, ease: 'power1.out' });

    gsap.killTweensOf('#FunctionDescriptionText, #FunctionDescriptionWrapper');
    gsap.to('#FunctionDescriptionWrapper', { opacity: wrapperOpacity, duration: 0.01 });

    if (isHover) {
      gsap.fromTo(
        '#FunctionDescriptionText',
        { text: '' },
        { text: hoverDescription, duration: 2, delay: 0.01 }
      );
    } else {
      gsap.to('#FunctionDescriptionText', { text: '', duration: 0.01 });
    }
  }, [isHover]);

  useEffect(() => {
    let timeoutId;

    if (currentSection !== 3) {
      timeoutId = setTimeout(() => {
        setIsActive(false);
      }, 500);
    } else {
      setIsActive(true);
    }

    // console.log(isActive, currentSection);

    return () => {
      if (timeoutId) {
        clearTimeout(timeoutId);
      }
    };
  }, [currentSection]);
  return (
    <Container
      id={id}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      onClick={() => {
        navigate(url);
      }}
    >
      <SDiv
        width="100%"
        height="100%"
        innerHeight="96%"
        backgroundColor={theme.color.base3}
        shadowColor={theme.color.base5}
        outline="2.5px"
        boxShadowOffset="5px"
        id={`${id}SDiv`}
        style={{ overflow: 'hidden', cursor: 'pointer' }}
      >
        <SDivDown
          width="85%"
          height="60%"
          innerHeight="94%"
          outline="2.5px"
          backgroundColor={theme.colors.Black}
          shadowColor={theme.color.base6}
          boxShadowOffset="0px"
          style={{ cursor: 'pointer' }}
        >
          <Canvas
            // frameloop={isActive ? 'always' : 'demand'}
            style={{ width: '100%', height: '100%' }}
          >
            <PerspectiveCamera makeDefault fov={25} position={[0, 0, 10]} near={0.1} far={1000} />
            <ambientLight intensity={30} color="#999999" />
            {children}
          </Canvas>
        </SDivDown>
        <TextDiv>
          <CardTitleDiv id={`${id}Title`}>
            <ArrowImg id={`${id}ArrowImg`} src={arrow} />
            {title}
          </CardTitleDiv>
          <CardDescriptionDiv id={`${id}Description`}>{description}</CardDescriptionDiv>
        </TextDiv>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 20%;
  height: 50vh;
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1;
`;

const TextDiv = styled.div`
  width: 80%;
  height: 30%;
  display: flex;
  flex-direction: column;
  justify-content: end;
  gap: 1vh;
  overflow: hidden;
`;

const CardTitleDiv = styled.div`
  width: 100%;
  height: 40%;
  align-items: center;
  font-size: clamp(18px, 2.2vw, 3vw);
  font-weight: 600;
  color: ${(props) => props.theme.color.black};
  overflow: hidden;
`;

const CardDescriptionDiv = styled.div`
  width: 100%;
  height: 30%;
  align-items: center;
  font-size: clamp(10px, 1.1vw, 2vw);
  font-weight: 600;
  color: ${(props) => props.theme.color.black};
`;

const ArrowImg = styled.img`
  width: 15%;
  object-fit: cover;
  transition: all 0.3s ease;
`;

export default LandingFunctionCard;
