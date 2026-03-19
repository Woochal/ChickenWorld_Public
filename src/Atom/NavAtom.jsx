import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';
const { persistAtom } = recoilPersist();

export const navTextBlack = atom({
  key: 'navTextColor',
  default: true,
  effects_UNSTABLE: [persistAtom],
});
