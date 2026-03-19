import styled from 'styled-components';
// import Star from "../../../../assets/images/star.png";
import Comment from './Comment';
import CommentFilter from './CommentFilter';
import AddComment from './AddComment';
import { forwardRef, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import SDiv from '../../../../components/common/SDiv';
import { useTheme } from 'styled-components';

const CommentList = forwardRef(
  (
    { comments, commentCount, onOpen, isLoading, fetchNextPage, hasNextPage, isFetchingNextPage },
    ref
  ) => {
    const [commentAll, setCommentAll] = useState(false);
    const infoAllCommentRef = useRef(null);
    const theme = useTheme();

    // useInView는 React Intersection Observer API를 쉽게 사용할 수 있게 해주는 훅
    // 요소가 뷰포트에 들어왔는지 감지하는데 사용된다.
    // ref: 관찰할 요소에 붙일 ref
    // inView: 요소가 뷰포트 안에 있으면 true, 밖에 있으면 false
    // loadMoreRef는 ref를 다른 이름으로 구조분해한 것
    const { ref: loadMoreRef, inView } = useInView();

    // 새로운 데이터 로드
    useEffect(() => {
      // ref 요소가 뷰포트에 들어왔고, 더 많은 데이터가 있고, 데이터 로드가 안 되고 있으면 새로운 데이터 로드
      if (inView && hasNextPage && !isFetchingNextPage) {
        fetchNextPage();
      }
    }, [inView]);

    const handleClick = () => {
      setCommentAll(!commentAll);
      onOpen?.();
    };

    return (
      <Container ref={ref}>
        <AllCommentDiv ref={infoAllCommentRef}>
          <ChickenCommentAllTitleDiv>
            <ChickenCommentNameDiv>코멘트({commentCount})</ChickenCommentNameDiv>
            <ButtonDiv style={{ height: '70%' }}>
              <CommentFilter />
              <SDiv
                width="100px"
                height="100%"
                innerHeight="80%"
                textColor={theme.color.white}
                backgroundColor={theme.color.main_bright}
                shadowColor={theme.color.main_dark}
                outline="2.5px"
                boxShadowOffset="5px"
                childrenFlexDirection="row"
                borderRadius="10px"
                hoverAnimation={false}
                onClick={handleClick}
              >
                전체보기
              </SDiv>
            </ButtonDiv>
          </ChickenCommentAllTitleDiv>
          <ChickenCommentAllContentDiv>
            <AddComment />
            {commentCount === 0 ? (
              <ChickenNoCommentDiv>코멘트가 비어있어요...</ChickenNoCommentDiv>
            ) : (
              <>
                {isLoading ? (
                  <LoadingSpinner />
                ) : (
                  <>
                    {comments.map((comment, key) => (
                      <Comment key={key} data={comment} />
                    ))}
                    {/* 아래 컴포넌트가 뷰포트에 들어오면 댓글 더 로드 */}
                    <LoadingTrigger ref={loadMoreRef}>
                      {isFetchingNextPage ? <LoadingSpinner /> : ''}
                    </LoadingTrigger>
                  </>
                )}
              </>
            )}
          </ChickenCommentAllContentDiv>
        </AllCommentDiv>
      </Container>
    );
  }
);

const Container = styled.div`
  width: 100%;
  height: 100%;
  min-height: 100%;
  background-color: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const AllCommentDiv = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  background-color: ${(props) => props.theme.color.base3};
  flex-direction: column;
  align-items: end;
`;

const ChickenCommentAllTitleDiv = styled.div`
  width: 100%;
  height: 10%;
  align-items: center;
  justify-content: space-between;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  background-color: ${(props) => props.theme.color.white};
  padding-left: 5%;
  padding-right: 5%;
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const ChickenCommentNameDiv = styled.div`
  width: 40%;
  height: 100%;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
`;

const ButtonDiv = styled.div`
  width: 50%;
  max-width: 220px;
  height: 100%;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid red; */
`;

const ChickenScoreDiv = styled.div`
  width: auto;
  height: 100%;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
`;

const ChickenCommentAllButtonDiv = styled.div`
  width: fit-content;
  margin-left: 1vh;
  padding: 8px 16px;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.main};
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  border-radius: 10px;
  cursor: pointer;
`;

const ChickenCommentAllContentDiv = styled.div`
  width: 100%;
  height: 90%;
  flex-direction: column;
  align-items: center;
  padding: 0 5% 2vh 5%;
  overflow-y: auto;
  overflow-x: hidden;
  & > * {
    flex-shrink: 0;
  }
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

const ChickenNoCommentDiv = styled.div`
  width: 100%;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  color: ${(props) => props.theme.color.base5};
  /* border: 1px solid red; */
`;

export default CommentList;
