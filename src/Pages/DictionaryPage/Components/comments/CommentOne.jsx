import React, { useEffect } from 'react';
import styled from 'styled-components';
import ChickenLikeClicked from '../../../../assets/images/chicken_like_clicked.png';
import ChickenDisLikeClicked from '../../../../assets/images/chicken_dislike_clicked.png';
import DefaultProfile from '../../../../assets/images/profile_mid.png';
import { isLoggedInRecoil } from '../../../../Atom/LoginAtom';
import { useRecoilState } from 'recoil';
import { useState } from 'react';
import Modal from '../../../../components/common/Modal';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const CommentOne = ({ height, data }) => {
  const [commentData, setCommentData] = useState(data[0]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [commentNumber, setCommentNumber] = useState(0);
  const [animationFlag, setAnimationFlag] = useState(false);

  useEffect(() => {
    if (commentData?.id !== undefined) {
      setAnimationFlag((prev) => !prev);
      const timer = setInterval(() => {
        // console.log("timer");
        setCommentNumber((prev) => {
          return prev < data.length - 1 ? prev + 1 : 0;
        });
      }, 8000);
      return () => clearInterval(timer);
    }
  }, [data, commentData]); // data를 안 넣으면 length가 0이여서 바뀌지 않는다.

  const commentAnimationTimeline = gsap.timeline({});

  useGSAP(() => {
    if (commentData?.id !== undefined) {
      // console.log("start");

      commentAnimationTimeline.to('#comment-one', {
        delay: 7,
        scale: 0.9,
        duration: 0.3,
        ease: 'power1.in',
      });
      commentAnimationTimeline.to('#comment-one', {
        y: -300,
        scale: 1,
        duration: 0.5,
        ease: 'power1.in',
      });
      commentAnimationTimeline.to('#comment-one', {
        x: -300,
        y: 300,
        duration: 0.01,
        ease: 'power1.in',
      });
      commentAnimationTimeline.to('#comment-one', {
        x: 0,
        duration: 0.01,
        ease: 'power1.in',
      });
      commentAnimationTimeline.to('#comment-one', {
        y: 0,
        duration: 0.5,
        ease: 'power1.out',
      });
    }
  }, [animationFlag]);

  useEffect(() => {
    setCommentData(data[commentNumber]);
  }, [commentNumber, data]);

  return (
    <ChickenCommentTopDiv height={height}>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="신분증이 필요한 서비스입니다!"
        />
      )}
      {commentData?.id === undefined ? (
        <ChickenNoCommentDiv>코멘트가 아직 없어요...</ChickenNoCommentDiv>
      ) : (
        <ChickenCommentOneDiv id="comment-one">
          <ChickenCommentLeftDiv>
            <ChickenCommentUserImgDiv>
              <ChickenCommentUserImg
                src={commentData.profileImg ? commentData.profileImg : DefaultProfile}
              />
            </ChickenCommentUserImgDiv>
            <ChickenCommentUserProfileDiv>
              <ChickenCommentUserDegreeDiv>{commentData.degree}</ChickenCommentUserDegreeDiv>
            </ChickenCommentUserProfileDiv>
          </ChickenCommentLeftDiv>
          <ChickenCommentRightDiv>
            <ChickenCommentInfoDiv>
              <ChickenCommentDateDiv>{commentData.nickname}</ChickenCommentDateDiv>
              <ChickenCommentLikeDislikeDiv>
                <ChickenCommentLikeDiv>
                  <img
                    src={ChickenLikeClicked}
                    style={{ width: '3vh', height: '3vh', objectFit: 'cover', marginRight: '1vh' }}
                  />
                  {commentData.likes}
                </ChickenCommentLikeDiv>
                <ChickenCommentDislikeDiv>
                  <img
                    src={ChickenDisLikeClicked}
                    style={{
                      width: '2.5vh',
                      height: '2.5vh',
                      objectFit: 'cover',
                      marginRight: '1vh',
                    }}
                  />
                  {commentData.disLikes}
                </ChickenCommentDislikeDiv>
              </ChickenCommentLikeDislikeDiv>
            </ChickenCommentInfoDiv>
            <ChickenCommentDiv>{commentData.content}</ChickenCommentDiv>
          </ChickenCommentRightDiv>
        </ChickenCommentOneDiv>
      )}
    </ChickenCommentTopDiv>
  );
};

const ChickenCommentTopDiv = styled.div`
  width: 100%;
  height: 65%;
  /* height: ${(props) => `${props.height}%`}; */
  background-color: ${(props) => props.theme.color.base4};
  border-radius: 10px;
  overflow: hidden;
  /* padding: 5px; */
  /* border: 1px solid red; */
`;

const ChickenCommentLeftDiv = styled.div`
  width: 20%;
  height: 100%;
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding-left: 1vh;
  padding-right: 1vh;
  border-right: 1px solid ${(props) => props.theme.color.base4};
`;

const ChickenCommentUserImgDiv = styled.div`
  width: 100%;
  height: auto;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenCommentUserImg = styled.img`
  width: 80%;
  /* height: 100%; */
  aspect-ratio: 1;
  align-items: center;
  border: 1px solid black;
  border-radius: 999px;
  background-color: ${(props) => props.theme.color.white};
`;

const ChickenCommentUserProfileDiv = styled.div`
  width: 100%;
  height: auto;
  margin-top: 1vh;
  align-items: center;
  flex-direction: column;
  /* border: 1px solid red; */
`;

const ChickenCommentUserDegreeDiv = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.Caption};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const ChickenCommentRightDiv = styled.div`
  width: 80%;
  height: 100%;
  flex-direction: column;
  padding-left: 1vh;
  /* border: 1px solid red; */
`;

const ChickenCommentInfoDiv = styled.div`
  width: 100%;
  height: 30%;
  justify-content: space-between;
  padding-top: 0.5vh;
  /* border: 1px solid red; */
`;

const ChickenCommentDateDiv = styled.div`
  width: 40%;
  height: 100%;
  justify-content: start;
  align-items: center;
  font-weight: bold;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  /* border: 1px solid red; */
`;

const ChickenCommentLikeDislikeDiv = styled.div`
  width: 60%;
  height: 100%;
  justify-content: end;
  align-items: center;
  padding-right: 2.5vh;
  /* border: 1px solid red; */
`;

const ChickenCommentLikeDiv = styled.div`
  /* width: 45%; */
  height: 100%;
  justify-content: end;
  align-items: center;
  margin-right: 2vh;
  /* border: 1px solid red; */
`;

const ChickenCommentDislikeDiv = styled.div`
  /* width: 45%; */
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenCommentDiv = styled.div`
  width: 100%;
  height: auto;
  padding-right: 2vh;
  padding-top: 0.5vh;
  text-overflow: ellipsis;
  overflow: hidden;
  word-break: break-all;
  display: -webkit-box;
  -webkit-line-clamp: 4; // 원하는 라인수
  -webkit-box-orient: vertical;
  font-size: ${(props) => props.theme.fontSizesVH.TextSS};
  font-family: 'SUIT-Regular';
  /* border: 1px solid red; */
`;

const ChickenNoCommentDiv = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  color: ${(props) => props.theme.color.base5};
`;

const ChickenCommentOneDiv = styled.div`
  width: 100%;
  height: 100%;
  border: 0.5px solid ${(props) => props.theme.color.base3};
  border-radius: 10px;
  background-color: ${(props) => props.theme.color.base3};
`;

export default CommentOne;
