// src/pages/OAuthCallback.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useRecoilState } from 'recoil';
import { isLoggedInRecoil } from '../../../Atom/LoginAtom';
import { userDataRecoil } from '../../../Atom/UserDataAtom';

const OAuthCallback = () => {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [userData, setUserData] = useRecoilState(userDataRecoil);

  useEffect(() => {
    // URL 파라미터에서 정보 가져오기
    const urlParams = new URLSearchParams(window.location.search);
    const accessToken = urlParams.get('accessToken');
    const refreshToken = urlParams.get('refreshToken');
    const role = urlParams.get('userRole');

    // console.log(accessToken, refreshToken, role);

    if (accessToken && refreshToken) {
      // localStorage에 저장
      localStorage.setItem('accessToken', accessToken);
      localStorage.setItem('refreshToken', refreshToken);
      localStorage.setItem('userRole', role);

      setIsLoggedIn(true);

      setUserData({ ...userData, isAdmin: role === 'ROLE_ADMIN' });

      // // 메인 페이지로 리다이렉트
      // navigate('/home');
      console.log('로그인 성공');
    } else {
      // 로그인 실패 처리
      // navigate('/login');
      console.log('로그인 실패');
    }
  }, []);

  // 상태 업데이트 후 navigate
  useEffect(() => {
    if (isLoggedIn) {
      navigate('/home');
    }
  }, [isLoggedIn]);

  return <div>로그인 처리중...</div>;
};

export default OAuthCallback;
