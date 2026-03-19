import React, { useState } from 'react';
import styled from 'styled-components';
import Modal from '../../../components/common/Modal';
import { addChickenScoreAPI, getChickenScoreByUserAPI } from '@/api/chicken';
import FullStar from '../../../assets/images/star.png';
import EmptyStar from '../../../assets/images/star_empty.png';
import HalfStar from '../../../assets/images/star_half.png';
import StarOutline from '../../../assets/images/star_outline.png';
import { useRecoilState, useRecoilValue } from 'recoil';
import {
  chickenFilterRecoil,
  chickenScoreByUserRecoil,
  chickenSelectedRecoil,
} from '../../../Atom/ChickenAtom';
import { isLoggedInRecoil } from '../../../Atom/LoginAtom';
import { userDataRecoil } from '../../../Atom/UserDataAtom';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useTheme } from 'styled-components';
import SDiv from '../../../components/common/SDiv';
const ChickenInfoScore = () => {
  const [prevScore, setPrevScore] = useState(0);
  const [score, setScore] = useState(5);
  const [scoreModal, setScoreModal] = useState(false);
  const [selectedChicken, setSelectedChicken] = useRecoilState(chickenSelectedRecoil);
  const isLoggedIn = useRecoilValue(isLoggedInRecoil);
  const queryClient = useQueryClient();
  const chickenFilter = useRecoilValue(chickenFilterRecoil);
  const [chickenScoreByUser, setChickenScoreByUser] = useRecoilState(chickenScoreByUserRecoil);
  const theme = useTheme();

  const { data: chickenScore = 0 } = useQuery({
    queryKey: ['chickenScoreByUser', selectedChicken?.chicken_id],
    queryFn: async () => {
      const response = await getChickenScoreByUserAPI(selectedChicken?.chicken_id);
      setPrevScore(response.score);
      return response.score;
    },
    enabled: !!selectedChicken?.chicken_id,
  });

  const scoreMutation = useMutation({
    mutationFn: () => addChickenScoreAPI(selectedChicken.chicken_id, score),

    onMutate: async () => {
      // 진행 중인 쿼리 취소
      await queryClient.cancelQueries(['chickenScoreByUser', selectedChicken?.chicken_id]);

      // 이전 데이터 저장
      const previousChickenList = queryClient.getQueryData([
        'chickenScoreByUser',
        selectedChicken?.chicken_id,
      ]);

      // 낙관적 업데이트가 가능하려면 유저가 기존에 평가를 했었는지 안했었는지 알아야 한다.
      // 평가 여부는 서버에서 받아온다. 0점이면 평가 안했었고, 0점이 아니면 평가 한 것.
      if (prevScore > 0) {
        // 이미 평가 했었을 때
        setSelectedChicken((prev) => ({
          ...prev,
          score:
            Math.round(
              ((prev.score * prev.scoreCount - prevScore + score) / prev.scoreCount) * 100
            ) / 100, // 새로운 점수로 업데이트
        }));
      } else {
        // 처음 평가 시
        setSelectedChicken((prev) => ({
          ...prev,
          score:
            Math.round(((prev.score * prev.scoreCount + score) / (prev.scoreCount + 1)) * 100) /
            100, // 새로운 점수로 업데이트
          scoreCount: prev.scoreCount + 1, // 평가 수 증가
        }));
      }
      setPrevScore(score);
      // setChickenScoreByUser(score);
      // 모달 닫고 점수 초기화
      setScoreModal(false);
      setScore(0);

      return { previousChickenList };
    },

    onError: (err, variables, context) => {
      // 에러 시 이전 상태로 롤백
      setSelectedChicken(context.previousChickenList);
      // setChickenScoreByUser(0);
    },

    onSuccess: (response) => {
      // 서버 응답으로 최종 업데이트
      setSelectedChicken((prev) => ({
        ...prev,
        score: response.score,
        scoreCount: response.scoreCount,
      }));
    },
  });

  const handleScoreSave = () => {
    scoreMutation.mutate();
  };

  const handleStarClick = (index, isRight) => {
    const newScore = isRight ? index + 1 : index + 0.5;
    setScore(newScore);
  };

  const renderStars = () => {
    const stars = [];
    for (let i = 0; i < 5; i++) {
      const starValue = i + 1;
      let starImage = EmptyStar;

      if (score >= starValue) {
        starImage = FullStar;
      } else if (score >= starValue - 0.5) {
        starImage = HalfStar;
      }

      stars.push(
        <StarContainer key={i}>
          <StarHalf
            isLeft
            onClick={() => handleStarClick(i, false)}
            src={score >= starValue - 0.5 ? starImage : EmptyStar}
          />
          <StarHalf
            onClick={() => handleStarClick(i, true)}
            src={score >= starValue ? starImage : EmptyStar}
          />
        </StarContainer>
      );
    }
    return stars;
  };

  return (
    <ChickenTypeDiv>
      <ScoreHeaderContainer>
        평점
        {/* <ChickenScoreButtonDiv onClick={() => setScoreModal(true)}>
          평가하기
        </ChickenScoreButtonDiv> */}
      </ScoreHeaderContainer>
      <ScoreDisplayContainer>
        <SDiv
          width="35%"
          height="100%"
          innerHeight="80%"
          textColor={theme.color.white}
          backgroundColor={theme.color.main_bright}
          shadowColor={theme.color.main_dark}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          borderRadius="7.5px"
          hoverAnimation={false}
          onClick={() => setScoreModal(true)}
        >
          <div
            style={{
              width: '100%',
              height: '100%',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: theme.fontSizesVH.TextSS,
            }}
          >
            평가하기
          </div>
        </SDiv>
        {/* {prevScore === 0 ? <StarIcon src={StarOutline} /> : <StarIcon src={FullStar} />} */}
        <StarIcon src={FullStar} />
        {selectedChicken.score}
        <CommentCount>({selectedChicken.scoreCount})</CommentCount>
      </ScoreDisplayContainer>
      {scoreModal && !isLoggedIn && (
        <Modal
          isOpen={scoreModal}
          setIsOpen={setScoreModal}
          buttonTextLeft="돌아가기"
          buttonTextRight="로그인"
        >
          신분증이 필요한 서비스입니다!
        </Modal>
      )}
      {scoreModal && isLoggedIn && (
        <Modal
          isOpen={scoreModal}
          setIsOpen={setScoreModal}
          height={prevScore === 0 ? '42vh' : '46vh'}
          buttonHeight="20%"
          buttonTextLeft="취소"
          buttonTextRight="확인"
          buttonTextRightOnClick={handleScoreSave}
          //   isLoading={scoreMutation.isLoading}
        >
          <RatingContainer>
            <div>치킨 점수를 평가해주세요!</div>

            <StarsWrapper>{renderStars()}</StarsWrapper>
            <ScoreText>
              {chickenScore === 0 ? (
                score + '점'
              ) : (
                <div style={{ fontSize: theme.fontSizesVH.TextM, marginTop: '1vh' }}>
                  <div style={{ marginRight: '4vh' }}>이전 평가 {prevScore}점</div>
                  <div>현재 평가 {score}점</div>
                </div>
              )}
            </ScoreText>
          </RatingContainer>
        </Modal>
      )}
    </ChickenTypeDiv>
  );
};

const ChickenTypeDiv = styled.div`
  width: 100%;
  height: 16%;
  font-size: 2.5vh;
  justify-content: space-between;
  margin-top: 0.3vh;

  /* border: 1px solid red; */
`;

const ChickenScoreButtonDiv = styled.div`
  width: auto;
  height: 80%;
  align-items: center;
  justify-content: center;
  margin-left: 1vh;
  margin-top: 0.3vh;
  font-size: ${(props) => props.theme.fontSizesVH.TextSS};
  color: ${(props) => props.theme.color.main};
  border: 2px solid ${(props) => props.theme.color.main};
  border-radius: 10px;
  padding-left: 1vh;
  padding-right: 1vh;
  cursor: pointer;
`;

const ScoreHeaderContainer = styled.div`
  width: 20%;
  display: flex;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid red; */
`;

const ScoreDisplayContainer = styled.div`
  width: 80%;
  display: flex;
  align-items: center;
  justify-content: end;
  /* border: 1px solid red; */
`;

const StarIcon = styled.img`
  width: 3.3vh;
  height: 3.3vh;
  object-fit: cover;
  margin-left: 1vh;
  margin-right: 0.5vh;
`;

const CommentCount = styled.div`
  margin-left: 0.5vh;
  color: gray;
`;

const RatingContainer = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 2vh;
`;

const StarsWrapper = styled.div`
  display: flex;
  margin-top: 1vh;
  gap: 5px;
`;

const StarContainer = styled.div`
  display: flex;
  height: 8vh;
  aspect-ratio: 1/1;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  /* border: 1px solid red; */
`;

const StarHalf = styled.img`
  height: 8vh;
  aspect-ratio: 1/2;
  object-fit: cover;
  ${(props) =>
    props.isLeft
      ? `
    object-position: 0;  // 이미지의 왼쪽 부분
  `
      : `
    object-position: right;  // 이미지의 오른쪽 부분
  `}
`;

const ScoreText = styled.div`
  /* font-size: 18px; */
  /* font-weight: bold; */
`;

export default ChickenInfoScore;
