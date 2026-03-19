import gsap from 'gsap';
import React, { useRef } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import styled from 'styled-components';
import SDivDown from '../../../components/common/SDivDown';
import { useTheme } from 'styled-components';

const TopMenu = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const menuRefs = useRef([]);
  const menuPointerRefs = useRef([]);

  const theme = useTheme();
  const menuList = [
    {
      name: '프로필',
      path: '/mypage/profile',
    },
    // {
    //     name: '나의 평가',
    //     path: '/mypage/userlog'
    // },
    // {
    //     name: '나의 글',
    //     path: '/mypage/userlog'
    // },
    // {
    //     name: '나의 댓글',
    //     path: '/mypage/userlog'
    // },
  ];

  // 마우스 따라다니는 애니메이션
  const handleMouseMove = (event, index) => {
    const element = menuRefs.current[index];
    const rect = element.getBoundingClientRect();
    const mouseX = event.clientX - rect.left - rect.width / 2; // 중앙 정렬
    const mouseY = event.clientY - rect.top - rect.height / 2; // 중앙 정렬

    gsap.to(element, {
      //   x: (mouseX * 0.1) - 20,
      y: mouseY * 0.1 + 5,
      duration: 0.2,
      ease: 'power1.out',
    });
  };

  const handleMouseEnter = (index, menu) => {
    const element = menuRefs.current[index];
    const pointerElement = menuPointerRefs.current[index];

    gsap.to(element, {
      duration: 0.3,
      ease: 'power1.out',
    });
    element.addEventListener('mousemove', (event) => handleMouseMove(event, index));
    gsap.to(pointerElement, {
      // top: `9%`,
      duration: 0.3,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = (index, chicken) => {
    const element = menuRefs.current[index];
    const pointerElement = menuPointerRefs.current[index];
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: 'power1.out',
    });
    element.removeEventListener('mousemove', (event) => handleMouseMove(event, index));
    gsap.to(pointerElement, {
      top: `102%`,
      duration: 0.3,
      ease: 'power1.out',
    });
  };

  return (
    <Container>
      {menuList.map((menu, index) => (
        <MenuItemDiv
        // ref={el => menuRefs.current[index] = el}
        // isActive={location.pathname.includes(menu.path)}
        // onMouseEnter={() => handleMouseEnter(index, menu)}
        // onMouseLeave={() => handleMouseLeave(index, menu)}
        // onClick={() => navigate(menu.path)}
        >
          <SDivDown
            width="90%"
            height="60px"
            innerHeight="80%"
            backgroundColor={theme.color.white}
            shadowColor={theme.color.base5}
            textColor={theme.color.black}
            textSize="1.3rem"
            outline="2.5px"
            boxShadowOffset="0px"
            overflow="visible"
          >
            {menu.name}
          </SDivDown>
        </MenuItemDiv>
      ))}
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 15%;
  align-items: center;
  justify-content: center;
  border-radius: 20px 20px 0 0;
  /* border-top: 1px solid ${(props) => props.theme.color.base5}; */
  /* border-bottom: 2px solid ${(props) => props.theme.color.black}; */
  background-color: ${(props) => props.theme.color.base5};
  /* border: 1px solid black; */
`;

const MenuItemDiv = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  /* outline: 2px solid ${(props) => props.theme.color.black}; */
  /* overflow: hidden; */
  border-radius: 20px 20px 0 0;
  cursor: pointer;
`;

const MenuPointerDiv = styled.div`
  width: 100%;
  height: 26px;
  opacity: 1;
  background-color: ${(props) => props.theme.color.base5};
  position: absolute;
  top: 100%;
  left: 0%;
  display: flex;
  align-items: center;
  justify-content: center;
  outline: 2px solid black;
`;

export default TopMenu;
