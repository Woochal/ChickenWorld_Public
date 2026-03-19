import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import ChickenLikeClicked from '../../../../assets/images/chicken_like_clicked.png';
import ChickenDisLikeClicked from '../../../../assets/images/chicken_dislike_clicked.png';
import DefaultProfile from '../../../../assets/images/profile_mid.png';
import Modal from '../../../../components/common/Modal';
import useReaction from '../../../../hooks/useReaction';
import formatDate from '../../../../utils/formatDate';
import { useRecoilState } from 'recoil';
import CommentOption from './CommentOption';
import ReplyComment from '../replyComments/ReplyComment';
import {
  getChickenReplyCommentsCountAPI,
  getChickenReplyCommentsScrollAPI,
  chickenCommentLikeAPI,
  chickenCommentDislikeAPI,
} from '@/api/chicken';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import AddReplyComment from '../replyComments/AddReplyComment';
import LoadingSpinner from '../../../../components/common/LoadingSpinner';
import { useTheme } from 'styled-components';
import { chickenSelectedRecoil, chickenCommentsFilterRecoil } from '../../../../Atom/ChickenAtom';
import { degreeColor } from '../../../../utils/degreeColor';

const ROWS_PER_PAGE = 10;

const Comment = ({ data }) => {
  const [commentData, setCommentData] = useState(data);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReplyOpen, setIsReplyOpen] = useState(false);
  const [commentDisliked, setCommentDisliked] = useState(data?.isDisliked);
  const [selectedChicken] = useRecoilState(chickenSelectedRecoil);
  const [selectedFilter] = useRecoilState(chickenCommentsFilterRecoil);
  const handleLikeClick = useReaction(
    data,
    setIsModalOpen,
    chickenCommentLikeAPI,
    ['chickenComments', selectedChicken.chicken_id, selectedFilter],
    { countField: 'likes', stateField: 'isLiked' }
  );
  const handleDislikeClick = useReaction(
    data,
    setIsModalOpen,
    chickenCommentDislikeAPI,
    ['chickenComments', selectedChicken.chicken_id, selectedFilter],
    { countField: 'disLikes', stateField: 'isDisliked' }
  );
  const theme = useTheme();

  const {
    data: replyComments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['replyComments', commentData?.id],
    queryFn: ({ pageParam = 1 }) =>
      getChickenReplyCommentsScrollAPI(data.id, pageParam, ROWS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
    enabled: isReplyOpen,
  });

  const replyCommentsData = replyComments?.pages.flatMap((page) => page) ?? [];

  const { data: replyCount = { commentCount: 0 } } = useQuery({
    queryKey: ['replyCount', commentData?.id],
    queryFn: () => getChickenReplyCommentsCountAPI(commentData?.id),
  });

  const commentReplyClickHandler = () => {
    setIsReplyOpen((prev) => !prev);
  };

  useEffect(() => {
    setCommentData(data);
  }, [data]);

  return (
    <Container>
      <ChickenCommentDiv>
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            setIsOpen={setIsModalOpen}
            children="신분증이 필요한 서비스입니다!"
          />
        )}
        <ChickenCommentTopDiv>
          <UserProfileDiv backgroundColor={degreeColor(commentData?.degree, theme)}>
            <UserProfileLeftDiv>
              <ChickenCommentUserImg
                src={commentData?.profileImg ? commentData?.profileImg : DefaultProfile}
              />
            </UserProfileLeftDiv>
            <UserProfileRightDiv>
              <UserProfileNicknameDiv>{commentData?.nickname}</UserProfileNicknameDiv>
              <UserProfileDegreeDiv>{commentData?.degree}</UserProfileDegreeDiv>
            </UserProfileRightDiv>
          </UserProfileDiv>
          <CommentOptionDiv>
            <CommentDateDiv>
              {commentData?.createdAt ? formatDate(commentData?.createdAt) : ''}
              <CommentOption commentData={commentData} />
            </CommentDateDiv>
          </CommentOptionDiv>
        </ChickenCommentTopDiv>

        <ChickenCommentContentDiv>
          <ChickenCommentTextDiv>{commentData?.content}</ChickenCommentTextDiv>
        </ChickenCommentContentDiv>

        <ChickenCommentBottomDiv>
          <ChickenCommentReplyDiv onClick={commentReplyClickHandler}>
            답글 {replyCount?.commentCount}
          </ChickenCommentReplyDiv>
          <ChickenCommentLikeDislikeDiv>
            <ChickenCommentLikeDiv
              onClick={handleLikeClick}
              style={{ border: commentData?.isLiked ? `1px solid ${theme.color.black}` : 'none' }}
            >
              <img
                src={ChickenLikeClicked}
                style={{
                  width: '20px',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  marginRight: '0.8vh',
                }}
              />
              {commentData?.likes}
            </ChickenCommentLikeDiv>
            <ChickenCommentDislikeDiv
              onClick={handleDislikeClick}
              style={{
                border: commentData?.isDisliked ? `1px solid ${theme.color.black}` : 'none',
              }}
            >
              <img
                src={ChickenDisLikeClicked}
                style={{
                  width: '18px',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  marginRight: '0.5vh',
                }}
              />
              {commentData?.disLikes}
            </ChickenCommentDislikeDiv>
          </ChickenCommentLikeDislikeDiv>
        </ChickenCommentBottomDiv>
      </ChickenCommentDiv>
      {isReplyOpen && (
        <ReplyCommentDiv>
          {replyCommentsData.map((replyComment, key) => (
            <ReplyComment key={key} data={replyComment} commentId={commentData?.id} />
          ))}
          {hasNextPage && (
            <ReplyCommentMoreDiv onClick={() => fetchNextPage()}>더보기</ReplyCommentMoreDiv>
          )}
          {isFetchingNextPage && <LoadingSpinner />}
          <AddReplyComment commentId={commentData?.id} />
          <ReplyCommentCloseDiv onClick={() => setIsReplyOpen(false)}>
            답글 닫기
          </ReplyCommentCloseDiv>
        </ReplyCommentDiv>
      )}
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  /* border: 1px solid red; */
`;

const ChickenCommentDiv = styled.div`
  width: 100%;
  height: auto;
  /* min-height: 10%; */
  /* max-height: 60px; */
  flex-direction: column;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  border-radius: 10px;
  margin-top: 1vh;
  padding: 15px 10px;
  padding: 10px 15px;
  /* border: 1px solid red; */
`;

const ChickenCommentTopDiv = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border-right: 1px solid ${(props) => props.theme.color.base4}; */
  /* border: 1px solid red; */
`;

const UserProfileDiv = styled.div`
  width: 35%;
  max-width: 130px;
  height: 100%;
  align-items: center;
  background-color: ${(props) => props.backgroundColor};
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const UserProfileLeftDiv = styled.div`
  /* width: 30%; */
  height: 100%;
  aspect-ratio: 1;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenCommentUserImg = styled.img`
  width: 80%;
  /* height: 80%; */
  aspect-ratio: 1;
  align-items: center;
  border: 1px solid black;
  border-radius: 999px;
  background-color: ${(props) => props.theme.color.white};
`;

const UserProfileRightDiv = styled.div`
  width: 70%;
  height: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-left: 0.3vh;
  /* border: 1px solid red; */
`;

const UserProfileNicknameDiv = styled.div`
  width: 100%;
  height: 40%;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  color: ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
`;

const UserProfileDegreeDiv = styled.div`
  width: 100%;
  height: 40%;
  align-items: center;
  font-size: clamp(8px, 1vw, 10px);
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const CommentOptionDiv = styled.div`
  width: 50%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenCommentContentDiv = styled.div`
  width: 100%;
  /* height: 100%; */
  min-height: 20px;
  padding: 1vh;
  /* border: 1px solid red; */
`;

const CommentDateDiv = styled.div`
  width: 60%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* padding-right: 2vh; */
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const ChickenCommentLikeDiv = styled.div`
  /* width: 45%; */
  width: fit-content;
  height: 100%;
  justify-content: end;
  align-items: center;
  padding: 0.5vh 1vh;
  margin-right: 0.5vh;
  font-size: ${(props) => props.theme.fontSizes.Caption};
  cursor: pointer;
  background-color: ${(props) => props.theme.color.base2};
  border-radius: 10px;
  &:hover {
    background-color: ${(props) => props.theme.color.base3};
  }
`;

const ChickenCommentDislikeDiv = styled.div`
  /* width: 45%; */
  width: fit-content;
  height: 100%;
  justify-content: end;
  align-items: center;
  padding: 0.5vh 1vh;
  font-size: ${(props) => props.theme.fontSizes.Caption};
  background-color: ${(props) => props.theme.color.base2};
  &:hover {
    background-color: ${(props) => props.theme.color.base3};
  }
  cursor: pointer;
  /* border: 0.5px solid ${(props) => props.theme.color.base4}; */
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const ChickenCommentTextDiv = styled.div`
  width: 100%;
  height: auto;
  /* min-height: 40%; */
  padding-top: 1vh;
  padding-right: 2vh;
  padding-bottom: 1.5vh;
  font-family: 'SUIT-Regular';
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* font-size: ${(props) => props.theme.fontSizes.Caption}; */
  /* border: 1px solid red; */
`;

const ChickenCommentBottomDiv = styled.div`
  width: 100%;
  height: 30px;
  /* max-height: 30%; */
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  /* border: 1px solid red; */
`;

const ChickenCommentLikeDislikeDiv = styled.div`
  width: 50%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenCommentReplyDiv = styled.div`
  width: fit-content;
  min-width: 50px;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* margin-left: 1vh; */
  padding: 0.5vh 1.5vh;
  background-color: ${(props) => props.theme.color.base2};
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  &:hover {
    background-color: ${(props) => props.theme.color.base3};
  }
  cursor: pointer;
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const ReplyCommentDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 10%;
  flex-direction: column;
  /* max-height: 60px; */
  align-items: end;
  /* background-color: ${(props) => props.theme.color.white}; */
  /* margin-top: 1vh; */
  /* padding-left: 5vh; */
  /* border: 1px solid red; */
`;

const ReplyCommentMoreDiv = styled.div`
  width: 95%;
  height: 30px;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  margin-top: 1vh;
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  &:hover {
    background-color: ${(props) => props.theme.color.base1};
  }
  cursor: pointer;
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const ReplyCommentCloseDiv = styled.div`
  width: 100%;
  height: 30px;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  &:hover {
    background-color: ${(props) => props.theme.color.base1};
  }
  cursor: pointer;
  border-radius: 0 0 10px 10px;
  /* border: 1px solid red; */
`;

export default Comment;
