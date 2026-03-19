import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';
import { getKoreanDate } from '../utils/dateUtils';
const { persistAtom } = recoilPersist();

const koreanDate = getKoreanDate();

export const debateArgumentFilterRecoil = atom({
  key: 'debateArgumentFilterRecoil',
  default: {
    sort: 'popular',
    date: koreanDate.date,
  },
});

export const selectedSideRecoil = atom({
  key: 'selectedSideRecoil',
  default: true,
  effects_UNSTABLE: [persistAtom],
});

export const selectedDebateIdRecoil = atom({
  key: 'selectedDebateIdRecoil',
  default: 0,
  effects_UNSTABLE: [persistAtom],
});
