import gsap from 'gsap';
import { useEffect, useRef, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import CommentOne from './comments/CommentOne';
import { useRecoilState } from 'recoil';
import { chickenCommentsFilterRecoil, chickenSelectedRecoil } from '../../../Atom/ChickenAtom';
import { getChickenCommentsCountAPI, getChickenCommentsScrollAPI } from '@/api/chicken';
import ChickenInfoScore from './ChickenInfoScore';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import CommentList from './comments/CommentList';
import ScrollTrigger from 'gsap/ScrollTrigger';
import HoverInfo from '../../../components/common/HoverInfo';
import QuestionMark2 from '../../../assets/images/questionmark2.png';
import SDiv from '../../../components/common/SDiv';
const ROWS_PER_PAGE = 10;

// ScrollTrigger 플러그인 등록
gsap.registerPlugin(ScrollTrigger);

const ChickenInfo = () => {
  const [selectedChicken, setSelectedChicken] = useRecoilState(chickenSelectedRecoil);
  const [selectedFilter, setSelectedFilter] = useRecoilState(chickenCommentsFilterRecoil);
  const infoRef = useRef(null);
  const allCommentRef = useRef(null);
  const theme = useTheme();

  // **** useQuery에 적용된 구조분해 할당 ****
  // data: comments = [] 은 아래 코드 2줄과 동일한 의미
  // const result = useQuery({ ... });
  // const comments = result.data || [];

  // 일반적인 객체 구조분해
  // const { data } = useQuery({ ... });  // data가 undefined일 수 있음
  // 기본값 설정과 이름 변경을 동시에
  // const { data: comments = [] } = useQuery({ ... });  // comments는 최소한 빈 배열
  // const { data: comments = [] } = useQuery({
  //   queryKey: ['chickenComments', selectedChicken?.chicken_id, selectedFilter],
  //   queryFn: () => getChickenCommentsAPI(selectedChicken?.chicken_id, selectedFilter),
  //   enabled: !!selectedChicken?.chicken_id, // selectedChicken?.chicken_id != null 와 같다
  // });

  // 스크롤을 활용한 댓글 로딩
  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['chickenComments', selectedChicken?.chicken_id, selectedFilter],
    queryFn: ({ pageParam = 1 }) =>
      getChickenCommentsScrollAPI(
        selectedChicken?.chicken_id,
        selectedFilter,
        pageParam,
        ROWS_PER_PAGE
      ),
    // 이거에 따라 hasNextPage가 결정된다.
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
    enabled: !!selectedChicken?.chicken_id,
  });

  // useInfiniteQyery는 데이터를 페이지 단위로 관리한다. 구조는 아래와 같다.
  // data = {
  //   pages: [
  //     { 0: [댓글1, 댓글2, 댓글3] },  // 1페이지
  //     { 1: [댓글4, 댓글5, 댓글6] },  // 2페이지
  //     { 2: [댓글7, 댓글8, 댓글9] }   // 3페이지
  //   ]
  // }
  // 때문에 그냥 Map이 아니라 flatMap을 활용하여 평탄화를 해야 댓글 배열을 생성할 수 있다.
  // comments 배열 생성
  const comments = data?.pages.flatMap((page) => page) ?? [];

  const { data: commentCount = { commentCount: 0 } } = useQuery({
    queryKey: ['commentCount', selectedChicken?.chicken_id],
    queryFn: () => getChickenCommentsCountAPI(selectedChicken?.chicken_id),
  });

  // 페이지 이동 스크롤 시 애니메이션 실행
  useEffect(() => {
    // ScrollTrigger 설정
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: infoRef.current,
        scroller: '.container',
        start: 'top -1%',
        end: 'top -99%',
        onEnter: () => handleCommentAll(true),
        onEnterBack: () => handleCommentAll(false),
        scrub: false,
      },
    });

    // 컴포넌트 언마운트 시 cleanup
    return () => {
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill());
    };
  }, []);

  const handleCommentAll = (show) => {
    const container = document.querySelector('.container');

    if (show) {
      // 댓글창으로 전환하는 애니메이션
      gsap.to(infoRef.current, {
        rotationX: 90,
        transformOrigin: 'bottom top',
        opacity: 0,
        duration: 0.8,
        ease: 'power2.inOut',
        // ease: "power2.out",
      });
      gsap.to(allCommentRef.current, {
        duration: 0.8,
        ease: 'power2.inOut',
        // ease: "power2.out",
      });

      container.scrollTo({
        top: container.scrollHeight,
        behavior: 'smooth',
      });
    } else {
      // 댓글창에서 정보창으로 전환하는 애니메이션
      gsap.to(infoRef.current, {
        display: 'flex',
        rotationX: 0,
        transformOrigin: 'bottom top',
        opacity: 1,
        duration: 0.8,
        ease: 'power2.inOut',
        // ease: "power2.out",
      });
      gsap.to(allCommentRef.current, {
        duration: 0.8,
        ease: 'power2.inOut',
        // ease: "power2.out",
      });
      container.scrollTo({
        top: 0,
        behavior: 'smooth',
      });
    }
  };

  return (
    <Container className="container">
      <Info
        ref={infoRef}
        style={{
          transformStyle: 'preserve-3d', // 3D 변환 활성화
          backfaceVisibility: 'hidden', // 뒷면 숨김
        }}
      >
        <InfoTop id="infoTop">
          <ChickenImgDiv>
            {/* <ChickenImg src={`${import.meta.env.VITE_DEV_URL_FILE}${selectedChicken?.imageUrl}`} /> */}
            <ChickenImg src={`${selectedChicken?.imageUrl}`} />
          </ChickenImgDiv>
          <ChickenBasicDiv>
            <ChickenNameDiv>{selectedChicken.chickenname}</ChickenNameDiv>
            <ChickenPriceDiv>
              <div>가격</div>
              <div>₩ {selectedChicken.price}</div>
            </ChickenPriceDiv>
            <ChickenBrandDiv>
              <div>브랜드</div>
              <div>{selectedChicken.brand}</div>
            </ChickenBrandDiv>
            <ChickenTypeDiv>
              <div>종류</div>
              <div>{selectedChicken.type}치킨</div>
            </ChickenTypeDiv>
            <ChickenInfoScore />
          </ChickenBasicDiv>
        </InfoTop>
        <InfoMid id="infoMid">
          <InfoMidLeft>
            <ChickenFeature>특징</ChickenFeature>
            <ChickenBatterDiv>
              <div>튀김옷</div>
              <div>{selectedChicken.batter}</div>
            </ChickenBatterDiv>
            <ChickenSpicinessDiv>
              <div style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
                맵기
                <HoverInfo hoveringText="3단계가 신라면정도 맵기" width="25">
                  <img
                    src={QuestionMark2}
                    style={{
                      height: '60%',
                      aspectRatio: '1/1',
                      marginLeft: '3px',
                      marginTop: '3px',
                    }}
                  />
                </HoverInfo>
              </div>
              <div>{selectedChicken.spiciness} 단계</div>
            </ChickenSpicinessDiv>
            <ChickenTopingDiv>
              <div>토핑</div>
              <div>{selectedChicken.toping}</div>
            </ChickenTopingDiv>
            <ChickenWeightDiv>
              <div style={{ height: '100%', justifyContent: 'center', alignItems: 'center' }}>
                중량
                <HoverInfo hoveringText="조리전/조리후/가식부" width="20">
                  <img
                    src={QuestionMark2}
                    style={{
                      height: '60%',
                      aspectRatio: '1/1',
                      marginLeft: '3px',
                      marginTop: '3px',
                    }}
                  />
                </HoverInfo>
              </div>
              <div style={{ fontSize: '2vh' }}>
                {selectedChicken.gramsB}g/{selectedChicken.gramsA}g/{selectedChicken.gramsE}g
              </div>
            </ChickenWeightDiv>
            <ChickenOriginDiv>
              <div>원산지</div>
              <div>{selectedChicken.origin}</div>
            </ChickenOriginDiv>
          </InfoMidLeft>
          <InfoMidRight>
            <ChickenNutrition>
              영양정보
              <HoverInfo hoveringText="100g 기준">
                <img
                  src={QuestionMark2}
                  style={{ height: '65%', aspectRatio: '1/1', marginLeft: '6px' }}
                />
              </HoverInfo>
            </ChickenNutrition>
            <ChickenKcalDiv>
              <div>칼로리</div>
              <div>{selectedChicken.kcal} kcal</div>
            </ChickenKcalDiv>
            <ChickenProteinDiv>
              <div>단백질</div>
              <div>{selectedChicken.protein} g</div>
            </ChickenProteinDiv>
            <ChickenSugarDiv>
              <div>당류</div>
              <div>{selectedChicken.sugar} g</div>
            </ChickenSugarDiv>
            <ChickenFatDiv>
              <div>지방</div>
              <div>{selectedChicken.fat} g</div>
            </ChickenFatDiv>
            <ChickenSodiumDiv>
              <div>나트륨</div>
              <div>{selectedChicken.sodium} mg</div>
            </ChickenSodiumDiv>
          </InfoMidRight>
        </InfoMid>
        <InfoBottom id="infoBottom">
          <ChickenCommentTitleDiv>
            <ChickenCommentScoreDiv>코멘트({commentCount?.commentCount})</ChickenCommentScoreDiv>
            {/* <ChickenCommentAllButtonDiv onClick={() => handleCommentAll(true)}>
            전체보기
          </ChickenCommentAllButtonDiv> */}
            <SDiv
              width="100px"
              height="70%"
              innerHeight="80%"
              textColor={theme.color.white}
              backgroundColor={theme.color.main_bright}
              shadowColor={theme.color.main_dark}
              outline="2.5px"
              boxShadowOffset="5px"
              childrenFlexDirection="row"
              borderRadius="10px"
              hoverAnimation={false}
              onClick={() => handleCommentAll(true)}
            >
              전체보기
            </SDiv>
          </ChickenCommentTitleDiv>
          <CommentOne height="100" data={comments[0] !== undefined ? comments : {}} />
          {/* <CommentList comments={comments} /> */}
        </InfoBottom>
      </Info>
      <CommentList
        ref={allCommentRef}
        comments={comments}
        commentCount={commentCount?.commentCount}
        onOpen={handleCommentAll}
        fetchNextPage={fetchNextPage}
        hasNextPage={hasNextPage}
        isFetchingNextPage={isFetchingNextPage}
      />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  background-color: none;
  align-items: center;
  border: 2px solid black;
  overflow-x: hidden;
  overflow-y: scroll;
  background-color: ${(props) => props.theme.color.black};
  perspective: 2800px; // 3D 효과를 위한 원근감 설정
`;

const Info = styled.div`
  width: 100%;
  height: 100%;
  min-height: 100%;
  background-color: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* border: 3px solid red; */
  transform-origin: center top; // 회전 기준점 설정
  will-change: transform; // 성능 최적화
  background-color: ${(props) => props.theme.color.white};
`;

const InfoTop = styled.div`
  width: 90%;
  height: 31%;
  /* background-color: ${(props) => props.theme.color.black}; */
  display: flex;
  align-items: center;
  padding-bottom: 1vh;
  /* border: 1px solid red; */
`;

const ChickenImgDiv = styled.div`
  width: 43%;
  height: 100%;
  display: flex;
  margin-top: 1vh;
  /* align-items: center; */
  /* border: 1px solid red; */
`;

const ChickenImg = styled.img`
  height: 92%;
  aspect-ratio: 1/1;
  object-fit: cover;
  border: 2px solid ${(props) => props.theme.color.black};
  border-radius: 5px;
`;

const ChickenBasicDiv = styled.div`
  width: 57%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* justify-content: space-evenly; */
  /* border: 1px solid red; */
`;

const ChickenNameDiv = styled.div`
  width: 100%;
  height: 26%;
  font-size: 3.5vh;
  white-space: nowrap;
  overflow: hidden;
  justify-content: end;
  /* border: 1px solid red; */
`;

const ChickenPriceDiv = styled.div`
  width: 100%;
  height: 16%;
  font-size: 2.5vh;
  justify-content: space-between;
  /* border: 1px solid red; */
`;

const ChickenBrandDiv = styled.div`
  width: 100%;
  height: 16%;
  font-size: 2.5vh;
  justify-content: space-between;
  margin-top: 0.3vh;
  /* border: 1px solid red; */
`;

const ChickenTypeDiv = styled.div`
  width: 100%;
  height: 16%;
  font-size: 2.5vh;
  justify-content: space-between;
  margin-top: 0.3vh;

  /* border: 1px solid red; */
`;

const InfoMid = styled.div`
  width: 100%;
  height: 35%;
  padding-left: 5%;
  padding-right: 5%;
  /* background-color: ${(props) => props.theme.color.black}; */
  align-items: center;
  border-top: 2px solid ${(props) => props.theme.color.black};
  /* border-bottom: 2px solid ${(props) => props.theme.color.black};; */
  /* border: 1px solid red; */
`;

const InfoMidLeft = styled.div`
  width: 50%;
  height: 100%;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  flex-direction: column;
  border-right: 2px solid black;
  /* border: 1px solid red; */
`;

const ChickenFeature = styled.div`
  width: 100%;
  height: 20%;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  /* border: 1px solid red; */
`;

const ChickenBatterDiv = styled.div`
  width: 100%;
  height: 15%;
  justify-content: space-between;
  align-items: center;
  padding-right: 1vh;
  /* margin-top: 1vh; */
  /* border: 1px solid red; */
`;

const ChickenSpicinessDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenTopingDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenWeightDiv = styled.div`
  width: 100%;
  height: 15%;
  font-size: 2.5vh;
  justify-content: space-between;
  align-items: center;
  padding-right: 1vh;
  /* border: 1px solid red; */
`;

const ChickenOriginDiv = styled.div`
  width: 100%;
  height: 15%;
  justify-content: space-between;
  align-items: center;
  padding-right: 1vh;
  /* border: 1px solid red; */
`;

const InfoMidRight = styled.div`
  width: 50%;
  height: 100%;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  flex-direction: column;
  /* border: 1px solid red; */
`;

const ChickenNutrition = styled.div`
  width: 100%;
  height: 20%;
  align-items: center;
  padding-left: 1vh;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  /* border: 1px solid red; */
`;

const ChickenKcalDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const ChickenProteinDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const ChickenSugarDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const ChickenFatDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const ChickenSodiumDiv = styled.div`
  width: 100%;
  height: 15%;
  padding-right: 1vh;
  justify-content: space-between;
  align-items: center;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const InfoBottom = styled.div`
  width: 100%;
  height: 30%;
  padding-left: 5%;
  padding-right: 5%;
  /* background-color: ${(props) => props.theme.color.black}; */
  flex-direction: column;
  align-items: center;
  border-top: 2px solid ${(props) => props.theme.color.black};
`;

const ChickenCommentTitleDiv = styled.div`
  width: 100%;
  height: 30%;
  align-items: center;
  justify-content: space-between;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  /* border: 1px solid red; */
`;

const ChickenCommentScoreDiv = styled.div`
  width: 60%;
  height: 100%;
  align-items: center;
  justify-content: start;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.white};
  /* border: 1px solid red; */
`;

const ChickenCommentAllButtonDiv = styled.div`
  /* width: 23%; */
  width: fit-content;
  /* height: 70%; */
  margin-left: 1vh;
  padding: 8px 16px;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.main};
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  border-radius: 10px;
  cursor: pointer;
  /* padding: 5px; */
  /* border: 1px solid red; */
`;

export default ChickenInfo;
