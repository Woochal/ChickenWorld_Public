import styled from 'styled-components';
import Argument from './Argument';
import ArgumentFilter from './ArgumentFilter';
import AddArgument from './AddArgument';
import { forwardRef, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import LoadingSpinner from '../../../../../../../../components/common/LoadingSpinner';
import { useTheme } from 'styled-components';
import { getKoreanDate, getSide } from '../../../../../../../../utils/dateUtils';
import SDiv from '../../../../../../../../components/common/SDiv';
import { useRecoilState, useRecoilValue } from 'recoil';
import {
  debateArgumentFilterRecoil,
  selectedSideRecoil,
} from '../../../../../../../../Atom/ForumAtom';
import { isLoggedInRecoil } from '../../../../../../../../Atom/LoginAtom';
import { getDebateDayLogScrollAPI, getDebateUserDataAPI } from '@/api/forum';
import { useInfiniteQuery } from '@tanstack/react-query';
import { useQuery } from '@tanstack/react-query';

const sortOptions = ['인기순', '최신순'];
const ROWS_PER_PAGE = 10;

const ArgumentList = ({ viewType, setViewType }) => {
  const theme = useTheme();
  const koreanDate = getKoreanDate();
  const todaySide = getSide();
  const currentSide = useRecoilValue(selectedSideRecoil);
  const isLoggedIn = useRecoilValue(isLoggedInRecoil);

  const [filter, setFilter] = useRecoilState(debateArgumentFilterRecoil);

  const { data, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage } = useInfiniteQuery({
    queryKey: ['forumArguments', filter, currentSide],
    queryFn: ({ pageParam = 1 }) => getDebateDayLogScrollAPI(filter, pageParam, ROWS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
    enabled: !!filter,
  });

  const argumentList = data?.pages.flatMap((page) => page) ?? [];

  const {
    data: userDebateData = {
      side: undefined,
      bettingAmount: 0,
      coin: 0,
    },
  } = useQuery({
    queryKey: ['forumUserDebateData'],
    queryFn: () => (isLoggedIn ? getDebateUserDataAPI() : null),
  });

  const { ref: loadMoreRef, inView } = useInView();

  useEffect(() => {
    // ref 요소가 뷰포트에 들어왔고, 더 많은 데이터가 있고, 데이터 로드가 안 되고 있으면 새로운 데이터 로드
    if (inView && hasNextPage && !isFetchingNextPage) {
      fetchNextPage();
    }
  }, [inView]);

  return (
    <Container>
      <SDiv
        id="DebateContentTitle"
        width="50%"
        height="100%"
        innerHeight="96%"
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        textColor={theme.color.black}
        textSize="clamp(15px, 1.5vw, 20px)"
        outline="2.5px"
        boxShadowOffset="3px"
        borderRadius="20px"
        scale="3px"
        style={{
          zIndex: 1,
        }}
      >
        <InternalContent>
          <ContentTitle>
            <TitleLeft>
              {koreanDate.day}
              {' - '}
              {todaySide}
              {['월요일', '화요일'].includes(koreanDate.day) ? ' 입론의 날' : ' 반론의 날'}
            </TitleLeft>
            <TitleRight>
              <ArgumentFilter options={sortOptions} type="sort" />
              <ViewChangeButton>
                <SDiv
                  width="100%"
                  height="100%"
                  innerHeight="80%"
                  borderRadius="10px"
                  backgroundColor={theme.color.sub4}
                  shadowColor={theme.color.sub_dark_shadow}
                  textColor={theme.color.white}
                  onClick={() => setViewType(!viewType)}
                  hoverAnimation={false}
                >
                  <ViewChangeButtonText>요약보기</ViewChangeButtonText>
                </SDiv>
              </ViewChangeButton>
            </TitleRight>
          </ContentTitle>

          <AllArgumentDiv>
            <AddArgument userDebateData={userDebateData} todaySide={todaySide} />
            <ArgumentArgumentAllContentDiv>
              {argumentList.length === 0 ? (
                <ArgumentNoArgumentDiv>주장이 없어요...</ArgumentNoArgumentDiv>
              ) : (
                <>
                  {isLoading ? (
                    <LoadingSpinner />
                  ) : (
                    <>
                      {argumentList.map((argument, key) => (
                        <Argument
                          key={key}
                          data={argument}
                          userDebateData={userDebateData}
                          todaySide={todaySide}
                        />
                      ))}
                      {/* 아래 컴포넌트가 뷰포트에 들어오면 댓글 더 로드 */}
                      <LoadingTrigger ref={loadMoreRef}>
                        {isFetchingNextPage ? <LoadingSpinner /> : ''}
                      </LoadingTrigger>
                    </>
                  )}
                </>
              )}
              <SizedBox height={50} />
            </ArgumentArgumentAllContentDiv>
          </AllArgumentDiv>
        </InternalContent>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 85%;
  /* min-height: 80%; */
  background-color: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-top: 90px;
  /* overflow: hidden; */
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const AllArgumentDiv = styled.div`
  width: 100%;
  height: 87%;
  position: relative;
  background-color: ${(props) => props.theme.color.base2};
  flex-direction: column;
  align-items: end;
  margin-top: 3%;
  border-radius: 20px;
  border: 2px solid ${(props) => props.theme.color.black};
  overflow: hidden;
  /* border: 1px solid red; */
`;

const ArgumentArgumentAllContentDiv = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  padding: 1% 2%;
  overflow-y: auto;
  overflow-x: hidden;
  & > * {
    flex-shrink: 0;
  }
  position: relative;
  /* border: 1px solid red; */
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

const ArgumentNoArgumentDiv = styled.div`
  width: 100%;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  color: ${(props) => props.theme.color.base5};
  /* border: 1px solid red; */
`;

const SizedBox = styled.div`
  width: 100%;
  height: ${(props) => props.height}px;
`;

const InternalContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: start;
  position: relative;
  padding: 3% 5%;
  /* background-color: ${(props) => props.theme.color.white}; */
`;

const ContentTitle = styled.div`
  width: 100%;
  height: 10%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  border-radius: 20px;
  font-size: clamp(15px, 2vw, 30px);
  /* font-family: "CookieRun-Bold"; */
  background-color: ${(props) => props.theme.color.sub5};
  z-index: 2;
  border: 2px solid ${(props) => props.theme.color.black};
`;

const TitleLeft = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  justify-content: start;
  align-items: center;
  padding-left: 4%;
  /* border: 1px solid red; */
`;

const TitleRight = styled.div`
  width: 30%;
  height: 70%;
  /* position: ${(props) => (props.viewType ? 'relative' : 'absolute')}; */
  position: absolute;
  right: 3%;
  display: flex;
  justify-content: space-between;
  align-items: center;
  /* border: 1px solid red; */
`;

const ViewChangeButton = styled.div`
  width: 48%;
  min-width: 80px;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: end;
  border-radius: 10px;
  /* background-color: ${(props) => props.theme.color.black_bright}; */
  cursor: pointer;
`;

const ViewChangeButtonText = styled.div`
  width: 100%;
  height: 100%;
  color: ${(props) => props.theme.color.black};
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  text-align: center;
  justify-content: center;
  align-items: center;
`;

export default ArgumentList;
