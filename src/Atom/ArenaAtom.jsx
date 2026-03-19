import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';
const { persistAtom } = recoilPersist();

export const enterArena = atom({
  key: 'enterArena',
  default: false,
});

export const chickenListRecoil = atom({
  key: 'chickenListRecoil',
  default: [],
  effects_UNSTABLE: [persistAtom],
});

export const gameTypeRecoil = atom({
  key: 'gameTypeRecoil',
  default: {
    type: '후라이드',
    year: 2025,
  },
});
