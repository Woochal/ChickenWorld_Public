import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';

const { persistAtom } = recoilPersist();
export const isLoggedInRecoil = atom({
  key: 'isLoggedInRecoil',
  default: false,
  effects_UNSTABLE: [persistAtom],
});
