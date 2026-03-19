import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { selectedDebateIdRecoil } from '../../../../../Atom/ForumAtom';
import { useQuery, useQueryClient, useInfiniteQuery } from '@tanstack/react-query';
import { getDebateDataHistoryScrollAPI } from '@/api/forum';
import LoadingSpinner from '../../../../../components/common/LoadingSpinner';
import { useInView } from 'react-intersection-observer';

const ROWS_PER_PAGE = 10;
const BoardHistory = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const setSelectedDebateId = useSetRecoilState(selectedDebateIdRecoil);
  const queryClient = useQueryClient();

  const {
    data: debateDataHistory,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['debateDataHistory'],
    queryFn: ({ pageParam = 1 }) => getDebateDataHistoryScrollAPI(pageParam, ROWS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
  });

  const debateData = debateDataHistory?.pages.flatMap((page) => page) ?? [];

  const { ref: loadMoreRef, inView } = useInView();

  // 새로운 데이터 로드
  useEffect(() => {
    // ref 요소가 뷰포트에 들어왔고, 더 많은 데이터가 있고, 데이터 로드가 안 되고 있으면 새로운 데이터 로드
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  return (
    <Container>
      <HistoryList>
        <HistoryTitle>
          <HistoryRound>회차</HistoryRound>
          <HistoryTopic>주제</HistoryTopic>
          <HistoryMoneyLine>
            <HistoryMoneyLineTitle>승자 배팅</HistoryMoneyLineTitle>
            <HistoryPercent>
              <HistoryDisAgreePercent>반대</HistoryDisAgreePercent>
              <HistoryAgreePercent>찬성</HistoryAgreePercent>
            </HistoryPercent>
          </HistoryMoneyLine>

          <HistoryWinner>결과</HistoryWinner>
        </HistoryTitle>
        <HistoryListContent>
          {debateData.map((debate, index) => (
            <HistoryListItem key={index}>
              <ItemHistoryRound>{debate?.round}</ItemHistoryRound>
              <ItemHistoryTopic
                onClick={() => {
                  // console.log(debate?.debateId);
                  setSelectedDebateId(debate?.debateId);
                  queryClient.invalidateQueries({
                    queryKey: ['forumDebateResultData', debate?.debateId],
                  });
                  navigate(`/forum/history`);
                }}
              >
                <span>{debate?.topic}</span>
              </ItemHistoryTopic>
              <ItemHistoryDisAgreePercent>
                {debate?.moneyLineDisagreePercent}%
              </ItemHistoryDisAgreePercent>
              <ItemHistoryAgreePercent>{debate?.moneyLineAgreePercent}%</ItemHistoryAgreePercent>
              <ItemHistoryWinner>
                <ItemHistoryWinnerText winner={debate?.win}>
                  {debate?.win ? '찬성 승' : '반대 승'}
                </ItemHistoryWinnerText>
              </ItemHistoryWinner>
            </HistoryListItem>
          ))}
          <LoadingTrigger ref={loadMoreRef}>
            {isFetchingNextPage ? <LoadingSpinner /> : ''}
          </LoadingTrigger>
        </HistoryListContent>
      </HistoryList>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  z-index: 2;
`;

const HistoryList = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  overflow: scroll;
  font-size: clamp(10px, 1vw, 15px);
  border-top: 1px solid ${(props) => props.theme.color.sub3};
`;

const HistoryTitle = styled.div`
  width: 100%;
  height: 10%;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub4};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
  position: sticky;
  top: 0;
`;

const HistoryRound = styled.div`
  width: 12%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;
const HistoryTopic = styled.div`
  width: 53%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryMoneyLine = styled.div`
  width: 22%;
  height: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border-left: 1px solid ${(props) => props.theme.color.base5};
`;

const HistoryMoneyLineTitle = styled.div`
  width: 100%;
  height: 50%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
`;

const HistoryPercent = styled.div`
  width: 100%;
  height: 50%;
  justify-content: center;
  align-items: center;
  border-top: 1px solid ${(props) => props.theme.color.base5};
`;

const HistoryAgreePercent = styled.div`
  width: 50%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryDisAgreePercent = styled.div`
  width: 50%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryWinner = styled.div`
  width: 13%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryListContent = styled.div`
  width: 100%;
  height: 90%;
  flex-direction: column;
  overflow-y: auto;
  & > * {
    flex-shrink: 0;
  }
`;

const HistoryListItem = styled.div`
  width: 100%;
  min-height: 7vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub5};
  border-bottom: 1px solid ${(props) => props.theme.color.base4};

  &:hover {
    background-color: ${(props) => props.theme.color.sub4};
    cursor: pointer;
  }
`;
const ItemHistoryRound = styled.div`
  width: 12%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryTopic = styled.div`
  width: 53%;
  height: 80%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 1vw;

  font-size: clamp(10px, 1vw, 15px);
  text-align: center;
  word-break: keep-all;
  overflow: hidden;

  & > span {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryAgreePercent = styled.div`
  width: 11%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryDisAgreePercent = styled.div`
  width: 11%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryWinner = styled.div`
  width: 13%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  color: ${(props) => props.theme.color.white};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryWinnerText = styled.span`
  height: 50%;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  padding: 0.5vh 0.5vw;
  background-color: ${(props) =>
    props.winner ? props.theme.color.money_blue : props.theme.color.money_red};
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

export default BoardHistory;
