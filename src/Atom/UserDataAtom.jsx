import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';

const { persistAtom } = recoilPersist();
export const userDataRecoil = atom({
  key: 'userDataRecoil',
  default: {
    nickname: '',
    age: 0,
    gender: '',
    degree: '',
    isAdmin: false,
  },
  effects_UNSTABLE: [persistAtom],
});
