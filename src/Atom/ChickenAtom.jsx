import { atom } from 'recoil';
import { recoilPersist } from 'recoil-persist';

const { persistAtom } = recoilPersist();

export const chickenFilterRecoil = atom({
  key: 'chickenFilterRecoil',
  default: {
    chickenname: '',
    sortType: '평점 높은 순',
    type: '전체',
    brand: '전체',
    spiciness: '전체',
    price: '전체',
  },
});

export const chickenListRecoil = atom({
  key: 'chickenListRecoil',
  default: [
    {
      chickenname: 'none',
      price: 0,
      brand: '',
      type: '',
      batter: '',
      spiciness: '',
      toping: [''],
      gramsB: 0,
      gramsA: 0,
      gramsE: 0,
      origin: '',
      kcal: 0,
      protein: 0,
      sugar: 0,
      fat: 0,
      sodium: 0,
      score: 0,
      image: '',
    },
  ],
});

export const chickenSelectedRecoil = atom({
  key: 'chickenSelectedRecoil',
  default: {
    chicken_id: 0,
    chickenname: 'none',
    price: 0,
    brand: '',
    type: '',
    batter: '',
    spiciness: '',
    toping: [''],
    gramsB: 0,
    gramsA: 0,
    gramsE: 0,
    origin: '',
    kcal: 0,
    protein: 0,
    sugar: 0,
    fat: 0,
    sodium: 0,
    score: 0,
    imageUrl: '',
  },
});

export const chickenIDSelectedRecoil = atom({
  key: 'chickenIDSelectedRecoil',
  default: 0,
});

export const chickenCommentsSelectedRecoil = atom({
  key: 'chickenCommentsSelectedRecoil',
  default: [
    {
      id: 0,
      nickname: '',
      degree: '',
      score: 0,
      commentLike: 0,
      commentDislike: 0,
      content: '',
      createdAt: '',
    },
  ],
});

export const chickenCommentsFilterRecoil = atom({
  key: 'chickenCommentsFilterRecoil',
  default: 'popular',
});

export const chickenScoreByUserRecoil = atom({
  key: 'chickenScoreByUserRecoil',
  default: 0,
  effects_UNSTABLE: [persistAtom],
});
