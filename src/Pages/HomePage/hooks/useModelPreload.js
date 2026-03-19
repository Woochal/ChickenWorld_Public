/**
 * 3D 모델 프리로드 훅
 *
 * 랜딩 페이지에서 사용하는 3D 모델들을 미리 로드
 */
import { useEffect } from 'react';
import { useGLTF } from '@react-three/drei';

const MODEL_PATHS = [
  '/models/book3.glb',
  '/models/chicken.glb',
  '/models/colosseum_decimated_draco.glb',
  '/models/agora.glb',
  '/models/chickenSDiv.glb',
  '/models/bookSDiv.glb',
  '/models/colosseumSDiv_decimated_draco.glb',
  '/models/agoraSDiv.glb',
];

/**
 * 3D 모델 프리로드
 */
const useModelPreload = () => {
  useEffect(() => {
    const preloadModels = async () => {
      await Promise.all(MODEL_PATHS.map((path) => useGLTF.preload(path)));
    };
    preloadModels();
  }, []);
};

export default useModelPreload;
