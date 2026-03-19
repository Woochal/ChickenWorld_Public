import styled from 'styled-components';
// import { logoImg } from '../../utils';
import { navLists } from '../../constants';
import { useNavigate, useLocation } from 'react-router-dom';
import { useRecoilState, useResetRecoilState, useRecoilValue } from 'recoil';
import { isLoggedInRecoil } from '../../Atom/LoginAtom';
// import { userDataRecoil } from '../../Atom/UserDataAtom';
import { logoutAPI, getUserProfileAPI } from '@/api/auth';
import { navTextBlack } from '../../Atom/NavAtom';
import { userDataRecoil } from '../../Atom/UserDataAtom';
import SDiv from './SDiv';
import { useTheme } from 'styled-components';
import profileImg from '../../assets/images/profile_mid.png';
import { useEffect, useState, useRef } from 'react';
import React from 'react';
import { chickenScoreByUserRecoil } from '../../Atom/ChickenAtom';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { selectedSideRecoil } from '../../Atom/ForumAtom';
import { showNavbar } from '../../Atom/LandingAtom';
import { gsap } from 'gsap';

const Navbar = () => {
  const navigator = useNavigate();
  const location = useLocation();
  const [loggedIn, setLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [navText, setNavText] = useRecoilState(navTextBlack);
  const [userData, setUserData] = useRecoilState(userDataRecoil);
  const resetUserData = useResetRecoilState(userDataRecoil);
  const resetDebateUserData = useResetRecoilState(selectedSideRecoil);
  const resetChickenScoreByUser = useResetRecoilState(chickenScoreByUserRecoil);
  const [dropdown, setDropdown] = useState(false);
  const theme = useTheme();
  const queryClient = useQueryClient();
  const isNavbarVisible = useRecoilValue(showNavbar);
  const headerRef = useRef(null);

  // 현재 경로가 홈페이지인지 확인
  const isHomePage = location.pathname === '/home' || location.pathname === '/';

  // Navbar 애니메이션 효과 적용
  useEffect(() => {
    if (!headerRef.current) return;

    if (isHomePage) {
      // 홈페이지에서는 showNavbar 값에 따라 애니메이션 적용
      if (isNavbarVisible) {
        gsap.to(headerRef.current, {
          opacity: 1,
          duration: 0.5,
          delay: 1,
          ease: 'power2.out',
          pointerEvents: 'auto', // 상호작용 활성화
        });
      } else {
        gsap.to(headerRef.current, {
          opacity: 0,
          duration: 0.2,
          ease: 'power2.out',
          pointerEvents: 'none', // 상호작용 비활성화 (투명해졌을 때 클릭 불가)
        });
      }
    } else {
      // 다른 페이지에서는 항상 표시
      gsap.to(headerRef.current, {
        opacity: 1,
        duration: 0.5,
        delay: 0.5,
        ease: 'power2.out',
        pointerEvents: 'auto',
      });
    }
  }, [isNavbarVisible, isHomePage]);

  const menuHandler = (e) => {
    console.log(e.target.id);
    if (e.target.id === '도서관') {
      navigator(`/dictionary`);
      setNavText(false);
    } else if (e.target.id === '투기장') {
      navigator(`/arena`);
      setNavText(false);
    } else if (e.target.id === '토론장') {
      navigator(`/forum`);
      setNavText(true);
    }
  };

  const loginHandler = () => {
    navigator('/login');
    setNavText(true);
  };

  const logoutHandler = async () => {
    const response = await logoutAPI();

    response === 1
      ? (setLoggedIn(false),
        resetUserData(),
        resetDebateUserData(),
        resetChickenScoreByUser(),
        // 모든 캐시 리셋
        queryClient.resetQueries(),
        navigator('/home'))
      : console.log('로그아웃 실패');
  };

  const dropdownHandler = (e) => {
    e.stopPropagation();
    setDropdown(!dropdown);
  };

  // 외부 클릭 감지 함수
  useEffect(() => {
    const closeDropdown = (e) => {
      if (dropdown) setDropdown(false);
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [dropdown]);

  const { data = {} } = useQuery({
    queryKey: ['userData'],
    queryFn: async () => {
      const response = await getUserProfileAPI();
      setUserData({
        ...userData,
        nickname: response.nickname,
        age: response.age,
        gender: response.gender,
        degree: response.degree,
      });
      return response;
    },
    enabled: loggedIn,
  });

  // Navbar가 완전히 투명해져도 DOM에서 제거하지 않음
  return (
    <Header ref={headerRef}>
      <Nav>
        <LogoDiv onClick={() => (navigator(`/`), setNavText(true))}>
          {/* <img src={logoImg} alt='Apple' width={14} height={18} /> */}
          치킨월드
        </LogoDiv>
        <NavItems>
          {navLists.map((nav) => (
            <NavItem key={nav} id={nav} textColor={navText} onClick={menuHandler}>
              {nav}
            </NavItem>
          ))}
          <LoginDiv>
            {loggedIn ? (
              <ProfileDiv onClick={dropdownHandler}>
                <ProfileImg src={profileImg} />
                {dropdown && (
                  <OptionsDropdown>
                    <OptionItem onClick={() => navigator(`/mypage`)}>프로필</OptionItem>
                    <OptionItem onClick={logoutHandler} style={{ color: '#e55454' }}>
                      로그아웃
                    </OptionItem>
                  </OptionsDropdown>
                )}
              </ProfileDiv>
            ) : (
              <SDiv
                width="100px"
                height="38px"
                innerHeight="80%"
                backgroundColor={theme.color.main}
                shadowColor={theme.color.main_dark}
                textColor={theme.color.white}
                outline="2.5px"
                boxShadowOffset="3px"
                borderRadius="10px"
                hoverAnimation={false}
                onClick={loginHandler}
              >
                입국하기
              </SDiv>
            )}
          </LoginDiv>
        </NavItems>
      </Nav>
    </Header>
  );
};

// 스타일드 컴포넌트 정의
const Header = styled.header`
  /* display: none; */
  position: fixed;
  width: 100%;
  height: 70px;
  background-color: rgba(0, 0, 0, 0);
  /* padding: 20px 20px;  */
  justify-content: space-between;
  align-items: center;
  /* border: 1px solid black; */
  z-index: 9;
  transition: opacity 0.5s ease;

  @media (min-width: 640px) {
    padding-left: 70px;
    padding-right: 70px;
  }
`;

const Nav = styled.nav`
  display: flex;
  width: 100%;
  max-width: 1920px;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* max-width: 1120px; */
  margin: 0 auto;
  /* border: 1px solid black; */
`;

const LogoDiv = styled.div`
  justify-content: center;
  color: ${(props) => props.theme.color.main_bright};
  font-size: ${(props) => props.theme.fontSizes.TitleXL};
  font-family: 'CookieRun-Black';
  cursor: pointer;
`;

const NavItems = styled.div`
  display: flex;
  flex: 1;
  justify-content: end;
  /* border: 1px solid black; */
  align-items: center;
  font-family: 'CookieRun-Bold';
  @media (max-width: 640px) {
    /* max-sm:hidden */
    display: none;
  }
`;

const NavItem = styled.div`
  padding-left: 20px; /* px-5 */
  padding-right: 20px; /* px-5 */
  font-size: ${(props) => props.theme.fontSizes.TextXL};
  color: ${(props) => (props.textColor ? props.theme.color.black : props.theme.color.base3)};
  transition: all 0.3s; /* transition-all */
  cursor: pointer; /* cursor-pointer */

  &:hover {
    color: ${(props) => props.theme.color.main};
  }
`;

const LoginDiv = styled.div`
  /* width: 110px; */
  height: 40px;
  margin-left: 20px; /* px-5 */
  /* justify-content: center; */
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const LoginButton = styled.button`
  width: 110px;
  height: 40px;
  color: ${(props) => props.theme.color.sub};
  background-color: ${(props) => props.theme.color.main};
  font-size: ${(props) => props.theme.fontSizes.TextL};
  font-family: 'CookieRun-Bold';
  border-radius: 7px;
  cursor: pointer; /* cursor-pointer */
`;

const ProfileDiv = styled.div`
  width: 40px;
  height: 40px;
  position: relative;
  cursor: pointer;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const ProfileImg = styled.img`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  border: 2px solid ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.white};
`;

const OptionWrapper = styled.div`
  position: relative;
  margin-left: 1vh;
  /* width: 10%; */
  /* font-size: 1.1rem; */
  cursor: pointer;
  /* border: 1px solid red; */
`;

const OptionsDropdown = styled.ul`
  position: absolute;
  min-width: 120px;
  max-height: 169px;
  top: 220%;
  left: 50%;
  transform: translate(-50%, -50%);
  list-style: none;
  background: ${(props) => props.theme.color.white};
  border-radius: 5px;
  /* box-shadow: 1px 1px 3px 0px rgba(0, 0, 0, 0.5); */
  padding: 8px 12px 8px 12px;
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid ${(props) => props.theme.color.black};
`;

const OptionItem = styled.li`
  width: 100%;
  height: 30px;
  /* border: 1px solid black; */
  border-radius: 2px;
  display: flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  &:hover {
    background: ${(props) => props.theme.color.base3};
  }
  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.color.base4}; /* 스크롤바 색상 */
  }
`;

export default Navbar;
