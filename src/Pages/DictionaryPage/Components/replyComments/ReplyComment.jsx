import React, { useEffect } from 'react';
import styled from 'styled-components';
import Modal from '../../../../components/common/Modal';
import useReaction from '../../../../hooks/useReaction';
import DefaultProfile from '../../../../assets/images/profile_mid.png';
import ChickenLikeClicked from '../../../../assets/images/chicken_like_clicked.png';
import ChickenDisLikeClicked from '../../../../assets/images/chicken_dislike_clicked.png';
import formatDate from '../../../../utils/formatDate';
import ReplyCommentOption from './ReplyCommentOption';
import { useState } from 'react';
import { useTheme } from 'styled-components';
import {
  chickenReplyCommentLikeAPI,
  chickenReplyCommentDislikeAPI,
} from '@/api/chicken';
import { degreeColor } from '../../../../utils/degreeColor';

const ReplyComment = ({ data, commentId }) => {
  const [replyCommentData, setReplyCommentData] = useState(data);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const handleLikeClick = useReaction(
    data,
    setIsModalOpen,
    chickenReplyCommentLikeAPI,
    ['replyComments', commentId],
    { countField: 'likes', stateField: 'isLiked' }
  );
  const handleDislikeClick = useReaction(
    data,
    setIsModalOpen,
    chickenReplyCommentDislikeAPI,
    ['replyComments', commentId],
    { countField: 'disLikes', stateField: 'isDisliked' }
  );
  const theme = useTheme();

  useEffect(() => {
    setReplyCommentData(data);
  }, [data]);

  return (
    <Container>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="신분증이 필요한 서비스입니다!"
        />
      )}
      <ChickenCommentTopDiv>
        <UserProfileDiv backgroundColor={degreeColor(replyCommentData?.degree, theme)}>
          <UserProfileLeftDiv>
            <ChickenCommentUserImg
              src={replyCommentData?.profileImg ? replyCommentData?.profileImg : DefaultProfile}
            />
          </UserProfileLeftDiv>
          <UserProfileRightDiv>
            <UserProfileNicknameDiv>{replyCommentData?.nickname}</UserProfileNicknameDiv>
            <UserProfileDegreeDiv>{replyCommentData?.degree}</UserProfileDegreeDiv>
          </UserProfileRightDiv>
        </UserProfileDiv>
        <CommentOptionDiv>
          <CommentDateDiv>
            {replyCommentData?.createdAt ? formatDate(replyCommentData?.createdAt) : ''}
            <ReplyCommentOption replyCommentData={replyCommentData} />
          </CommentDateDiv>
        </CommentOptionDiv>
      </ChickenCommentTopDiv>

      <ChickenCommentContentDiv>
        <ChickenCommentTextDiv>{replyCommentData?.content}</ChickenCommentTextDiv>
      </ChickenCommentContentDiv>

      <ChickenCommentBottomDiv>
        <ChickenCommentReplyDiv></ChickenCommentReplyDiv>
        <ChickenCommentLikeDislikeDiv>
          <ChickenCommentLikeDiv
            onClick={handleLikeClick}
            style={{
              border: replyCommentData?.isLiked ? `1px solid ${theme.color.black}` : 'none',
            }}
          >
            <img
              src={ChickenLikeClicked}
              style={{ width: '20px', aspectRatio: '1', objectFit: 'cover', marginRight: '0.8vh' }}
            />
            {replyCommentData?.likes}
          </ChickenCommentLikeDiv>
          <ChickenCommentDislikeDiv
            onClick={handleDislikeClick}
            style={{
              border: replyCommentData?.isDisliked ? `1px solid ${theme.color.black}` : 'none',
            }}
          >
            <img
              src={ChickenDisLikeClicked}
              style={{ width: '18px', aspectRatio: '1', objectFit: 'cover', marginRight: '0.5vh' }}
            />
            {replyCommentData?.disLikes}
          </ChickenCommentDislikeDiv>
        </ChickenCommentLikeDislikeDiv>
      </ChickenCommentBottomDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 95%;
  height: auto;
  /* max-height: 60px; */
  flex-direction: column;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  border-radius: 10px;
  margin-top: 1vh;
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
  width: 30%;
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
  background-color: ${(props) => props.theme.color.white};
  border: 1px solid black;
  border-radius: 999px;
`;

const UserProfileRightDiv = styled.div`
  width: 70%;
  height: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-left: 0.3vh;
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

export default ReplyComment;
