import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';

// localStorage에 데이터 지속성 설정
const { persistAtom } = recoilPersist({
  key: 'homePageVisitState', // localStorage에 저장될 키
  storage: localStorage, // 명시적으로 localStorage 지정
});

export const loadingFinished = atom({
  key: 'loadingFinished',
  default: false,
});

export const isFirstMount = atom({
  key: 'isFirstMount',
  default: true,
});

// 세션 기반 방문 이력 (브라우저 닫으면 초기화)
const sessionPersist = recoilPersist({
  key: 'homePageSessionState',
  storage: sessionStorage,
});

// 로딩 화면 표시 여부를 결정하는 상태
export const shouldShowLoading = atom({
  key: 'shouldShowLoading',
  default: true, // 기본값은 로딩 화면 표시
});

// 홈페이지 방문 이력 상태
export const hasVisitedHome = atom({
  key: 'hasVisitedHome',
  default: false, // 기본값은 false (방문하지 않음)
});

// Navbar 표시 여부 상태
export const showNavbar = atom({
  key: 'showNavbar',
  default: true, // 기본적으로 Navbar 표시
});

// 현재 랜딩 페이지 섹션
export const landingSection = atom({
  key: 'landingSection',
  default: 1, // 기본값은 섹션 1
});

// 필요에 따라 다른 상태들 추가...
