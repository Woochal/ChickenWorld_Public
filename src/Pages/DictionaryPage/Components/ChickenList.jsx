import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import { useRecoilState, useRecoilValue } from 'recoil';
import styled, { useTheme } from 'styled-components';
import {
  chickenListRecoil,
  chickenScoreByUserRecoil,
  chickenSelectedRecoil,
} from '../../../Atom/ChickenAtom';
import {
  getChickenAPI,
  getChickenFilteredListAPI,
  getChickenFilteredListScrollAPI,
} from '@/api/chicken';
import { useInfiniteQuery, useQueryClient } from '@tanstack/react-query';
import { chickenFilterRecoil } from '../../../Atom/ChickenAtom';
import { useInView } from 'react-intersection-observer';
import LoadingSpinner from '../../../components/common/LoadingSpinner';
import ChickenRequest from './ChickenRequest';

const ROWS_PER_PAGE = 10;

const ChickenList = () => {
  const [chickenList, setChickenList] = useRecoilState(chickenListRecoil);
  const [chickenSelected, setChickenSelected] = useRecoilState(chickenSelectedRecoil);
  const chickenRefs = useRef([]);
  const chickenBrandRefs = useRef([]);
  const chickenNameRefs = useRef([]);
  const chickenPointerRefs = useRef([]);
  const theme = useTheme();
  const [hasAnimated, setHasAnimated] = useState(false);
  const queryClient = useQueryClient();
  const [chickenFilter, setChickenFilter] = useRecoilState(chickenFilterRecoil);
  const [chickenScoreByUser, setChickenScoreByUser] = useRecoilState(chickenScoreByUserRecoil);

  // 시작 애니메이션
  useEffect(() => {
    // console.log(chickenList.length);
    if (chickenList.length > 1 && !hasAnimated) {
      gsap.fromTo(
        chickenRefs.current,
        {
          x: 200,
          opacity: 0,
        },
        {
          delay: 3,
          duration: 0.5,
          opacity: 1,
          x: 0,
          ease: 'power1.inOut',
          stagger: 0.1,
        }
      );
      setHasAnimated(true);
    }
  }, [chickenList, hasAnimated]);

  // 마우스 따라다니는 애니메이션
  const handleMouseMove = (event, index) => {
    const element = chickenRefs.current[index];
    const rect = element.getBoundingClientRect();
    const mouseX = event.clientX - rect.left - rect.width / 2; // 중앙 정렬
    // const mouseY = event.clientY - rect.top - rect.height / 2; // 중앙 정렬

    gsap.to(element, {
      x: mouseX * 0.1 - 20,
      // y: (mouseY * 0.1) - 10,
      duration: 0.2,
      ease: 'power1.out',
    });
  };

  const handleMouseEnter = (index, chicken) => {
    const element = chickenRefs.current[index];
    const pointerElement = chickenPointerRefs.current[index];

    gsap.to(element, {
      duration: 0.3,
      ease: 'power1.out',
    });
    element.addEventListener('mousemove', (event) => handleMouseMove(event, index));
    gsap.to(pointerElement, {
      left: `92.1%`,
      duration: 0.3,
      ease: 'power1.out',
    });
    gsap.to(chickenBrandRefs.current[index], {
      paddingLeft: `10px`,
      duration: 0.3,
      ease: 'power1.out',
    });
    gsap.to(chickenNameRefs.current[index], {
      paddingLeft: `10px`,
      duration: 0.3,
      ease: 'power1.out',
    });
  };

  const handleMouseLeave = (index, chicken) => {
    const element = chickenRefs.current[index];
    const pointerElement = chickenPointerRefs.current[index];
    gsap.to(element, {
      x: 0,
      y: 0,
      duration: 0.3,
      ease: 'power1.out',
    });
    element.removeEventListener('mousemove', (event) => handleMouseMove(event, index));
    gsap.to(pointerElement, {
      left: `100%`,
      duration: 0.3,
      ease: 'power1.out',
    });
    gsap.to(chickenBrandRefs.current[index], {
      paddingLeft: `30px`,
      duration: 0.3,
      ease: 'power1.out',
    });
    gsap.to(chickenNameRefs.current[index], {
      paddingLeft: `30px`,
      duration: 0.3,
      ease: 'power1.out',
    });
  };

  const chickenClickHandler = async (chicken) => {
    // 새로운 치킨 선택시 이전 댓글 데이터 캐시 무효화 -> 즉 새로운 댓글 로딩
    await queryClient.invalidateQueries(['chickenComments', chicken.chicken_id]);

    // 쿼리 무효화 한 이후 새로운 치킨 선택으로 변경 -> useQuery가 selectedChicken.chicken_id 로 키가 되어 있기 때문에 재실행
    setChickenSelected(chicken);
  };

  const { ref: loadMoreRef, inView } = useInView();

  useEffect(() => {
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  // 스크롤을 활용한 치킨 리스트 로딩
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['chickenList', chickenFilter],
    queryFn: ({ pageParam = 1 }) =>
      getChickenFilteredListScrollAPI(chickenFilter, pageParam, ROWS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
    enabled: !!chickenFilter,
  });

  // React Query 데이터를 Recoil state와 동기화.
  useEffect(() => {
    const chickens = data?.pages.flatMap((page) => page) ?? [];
    setChickenList(chickens);
    if (chickens.length > 1 && chickenSelected.chicken_id === 0) {
      setChickenSelected(chickens[0]);
    }
  }, [data]);

  // 새로운 useEffect 추가
  useEffect(() => {
    if (chickenSelected.chicken_id !== 0) {
      queryClient.invalidateQueries(['chickenScoreByUser', chickenSelected.chicken_id]);
    }
  }, [chickenSelected.chicken_id]);

  return (
    <Container id="list">
      <FilteredContent>
        {chickenList.length === 0 ? (
          <ChickenRequest />
        ) : (
          <>
            {chickenList.map((chicken, key) => (
              <ChickenEntity
                key={key}
                ref={(el) => (chickenRefs.current[key] = el)}
                onMouseEnter={() => handleMouseEnter(key, chicken)}
                onMouseLeave={() => handleMouseLeave(key, chicken)}
                onClick={() => chickenClickHandler(chicken)}
              >
                <ChickenBrand
                  ref={(el) => (chickenBrandRefs.current[key] = el)}
                  selected={chickenSelected.chicken_id === chicken.chicken_id}
                >
                  {chicken.brand}
                </ChickenBrand>
                <ChickenName
                  ref={(el) => (chickenNameRefs.current[key] = el)}
                  selected={chickenSelected.chicken_id === chicken.chicken_id}
                >
                  {chicken.chickenname}
                </ChickenName>
                <SizedBox />
                <ChickenPointerDiv ref={(el) => (chickenPointerRefs.current[key] = el)} />
              </ChickenEntity>
            ))}
          </>
        )}
        <LoadingTrigger ref={loadMoreRef}>
          {isFetchingNextPage ? <LoadingSpinner /> : ''}
        </LoadingTrigger>
      </FilteredContent>
    </Container>
  );
};

const Container = styled.div`
  width: 120%;
  height: 100%;
  background-color: none;
  display: flex;
  flex-direction: column;
  align-items: center;
  overflow-y: auto;
  /* 스크롤바 숨기기 */
  &::-webkit-scrollbar {
    display: none;
  }
  -ms-overflow-style: none; /* IE and Edge */
  scrollbar-width: none; /* Firefox */
  /* border: 1px solid red; */
`;

const FilteredContent = styled.div`
  width: 84%;
  height: 100%;
  background-color: ${(props) => props.theme.color.black};
  display: flex;
  flex-direction: column;
  overflow-y: visible;
  opacity: 1;
  /* border: 1px solid black; */
`;

const ChickenEntity = styled.div`
  width: 100%;
  height: 19%;
  background-color: ${(props) =>
    props.selected ? props.theme.color.main : props.theme.color.white};
  display: flex;
  flex-shrink: 0;
  flex-direction: column;
  justify-content: center;
  border: 2px solid black;
  cursor: pointer;
  position: relative;
  box-sizing: border-box;
  font-family: 'CookieRun-Bold';
  overflow: hidden;
  z-index: 150;
`;

const ChickenBrand = styled.div`
  width: 100%;
  height: 38%;
  color: ${(props) => (props.selected ? props.theme.color.main : props.theme.color.black)};
  display: flex;
  align-items: end;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizes.TextXL};
  padding-left: 30px;
`;

const ChickenName = styled.div`
  width: 100%;
  height: 52%;
  color: ${(props) => (props.selected ? props.theme.color.main : props.theme.color.black)};
  display: flex;
  align-items: top;
  justify-content: start;
  padding-left: 30px;
  padding-right: 20px;
  font-size: ${(props) => props.theme.fontSizesVH.TitleXL};
  font-weight: 900;
  /* white-space: nowrap; */
  overflow: hidden;
`;

const SizedBox = styled.div`
  width: 100%;
  height: 10%;
  /* border: 1px solid black; */
`;

const ChickenPointerDiv = styled.div`
  width: 100%;
  height: 100%;
  opacity: 1;
  background-color: ${(props) => props.theme.color.main};
  position: absolute;
  top: 0;
  left: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  border-left: 2px solid black;
  /* padding-left: 30px;
  padding-right: 20px; */
  /* white-space: nowrap; */
  /* overflow: hidden; */
`;

const LoadingTrigger = styled.div`
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

export default ChickenList;
