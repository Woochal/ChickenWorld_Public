import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import DebateLikeClicked from '../../../../../../../../assets/images/chicken_like_clicked.png';
import DebateDisLikeClicked from '../../../../../../../../assets/images/chicken_dislike_clicked.png';
import DefaultProfile from '../../../../../../../../assets/images/profile_mid.png';
import Modal from '../../../../../../../../components/common/Modal';
import useReaction from '../../../../../../../../hooks/useReaction';
import formatDate from '../../../../../../../../utils/formatDate';
import ArgumentOption from './ArgumentOption';
import ReplyArgument from '../replyArgument/ReplyArgument';
import { useInfiniteQuery, useQuery } from '@tanstack/react-query';
import AddReplyArgument from '../replyArgument/AddReplyArgument';
import LoadingSpinner from '../../../../../../../../components/common/LoadingSpinner';
import { useTheme } from 'styled-components';
import {
  getArgumentReplyScrollAPI,
  getArgumentReplyCountAPI,
  argumentLikeAPI,
  argumentDislikeAPI,
} from '@/api/forum';
import { useRecoilState } from 'recoil';
import { debateArgumentFilterRecoil } from '../../../../../../../../Atom/ForumAtom';
import { getSide } from '../../../../../../../../utils/dateUtils';
import { degreeColor } from '../../../../../../../../utils/degreeColor';
const ROWS_PER_PAGE = 10;

const Argument = ({ data, userDebateData, todaySide }) => {
  const [argumentData, setArgumentData] = useState(data);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isReplyOpen, setIsReplyOpen] = useState(false);
  const [filter, setFilter] = useRecoilState(debateArgumentFilterRecoil);
  const handleLikeClick = useReaction(
    data,
    setIsModalOpen,
    argumentLikeAPI,
    ['forumArguments', filter],
    { countField: 'likes', stateField: 'isLiked' }
  );
  const handleDislikeClick = useReaction(
    data,
    setIsModalOpen,
    argumentDislikeAPI,
    ['forumArguments', filter],
    { countField: 'disLikes', stateField: 'isDisliked' }
  );
  const theme = useTheme();

  const {
    data: replyArguments,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery({
    queryKey: ['replyArguments', argumentData?.id],
    queryFn: ({ pageParam = 1 }) => getArgumentReplyScrollAPI(data.id, pageParam, ROWS_PER_PAGE),
    getNextPageParam: (lastPage, allPages) => {
      const nextPage = allPages.length + 1;
      return lastPage?.length < ROWS_PER_PAGE || lastPage?.length === 0 ? undefined : nextPage;
    },
    enabled: isReplyOpen,
  });

  const replyArgumentsData = replyArguments?.pages.flatMap((page) => page) ?? [];

  const { data: replyCount = { argumentCount: 0 } } = useQuery({
    queryKey: ['replyCount', argumentData?.id],
    queryFn: () => getArgumentReplyCountAPI(argumentData?.id),
  });

  const argumentReplyClickHandler = () => {
    setIsReplyOpen((prev) => !prev);
  };

  useEffect(() => {
    setArgumentData(data);
  }, [data]);

  return (
    <>
      <DebateArgumentDiv>
        {isModalOpen && (
          <Modal
            isOpen={isModalOpen}
            setIsOpen={setIsModalOpen}
            children="신분증이 필요한 서비스입니다!"
          />
        )}
        <DebateArgumentTopDiv>
          <UserProfileDiv backgroundColor={degreeColor(argumentData?.degree, theme)}>
            <UserProfileLeftDiv>
              <DebateArgumentUserImg
                src={argumentData?.profileImg ? argumentData?.profileImg : DefaultProfile}
              />
            </UserProfileLeftDiv>
            <UserProfileRightDiv>
              <UserProfileNicknameDiv>{argumentData?.nickname}</UserProfileNicknameDiv>
              <UserProfileDegreeDiv>{argumentData?.degree}</UserProfileDegreeDiv>
            </UserProfileRightDiv>
          </UserProfileDiv>
          <ArgumentOptionDiv>
            <ArgumentDateDiv>
              {argumentData?.createdAt ? formatDate(argumentData?.createdAt) : ''}
              <ArgumentOption argumentData={argumentData} />
            </ArgumentDateDiv>
          </ArgumentOptionDiv>
        </DebateArgumentTopDiv>

        <DebateArgumentContentDiv>
          <DebateArgumentTextDiv>{argumentData?.content}</DebateArgumentTextDiv>
        </DebateArgumentContentDiv>

        <DebateArgumentBottomDiv>
          <DebateArgumentReplyDiv onClick={argumentReplyClickHandler}>
            답글 {replyCount?.argumentCount}
          </DebateArgumentReplyDiv>
          <DebateArgumentLikeDislikeDiv>
            <DebateArgumentLikeDiv
              onClick={userDebateData?.side === todaySide ? handleLikeClick : null}
              style={{ border: argumentData?.isLiked ? `1px solid ${theme.color.black}` : 'none' }}
            >
              <img
                src={DebateLikeClicked}
                style={{
                  width: '20px',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  marginRight: '0.8vh',
                }}
              />
              {argumentData?.likes}
            </DebateArgumentLikeDiv>
            <DebateArgumentDislikeDiv
              onClick={userDebateData?.side === todaySide ? handleDislikeClick : null}
              style={{
                border: argumentData?.isDisliked ? `1px solid ${theme.color.black}` : 'none',
              }}
            >
              <img
                src={DebateDisLikeClicked}
                style={{
                  width: '18px',
                  aspectRatio: '1',
                  objectFit: 'cover',
                  marginRight: '0.5vh',
                }}
              />
              {argumentData?.disLikes}
            </DebateArgumentDislikeDiv>
          </DebateArgumentLikeDislikeDiv>
        </DebateArgumentBottomDiv>
      </DebateArgumentDiv>
      {isReplyOpen && (
        <ReplyArgumentDiv>
          {replyArgumentsData.map((replyArgument, key) => (
            <ReplyArgument key={key} data={replyArgument} argumentId={argumentData?.id} />
          ))}
          {hasNextPage && (
            <ReplyArgumentMoreDiv onClick={() => fetchNextPage()}>더보기</ReplyArgumentMoreDiv>
          )}
          {isFetchingNextPage && <LoadingSpinner />}
          <AddReplyArgument
            argumentId={argumentData?.id}
            userSide={userDebateData?.side}
            todaySide={todaySide}
          />
          <ReplyArgumentCloseDiv onClick={() => setIsReplyOpen(false)}>
            답글 닫기
          </ReplyArgumentCloseDiv>
        </ReplyArgumentDiv>
      )}
    </>
  );
};

const DebateArgumentDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 10%;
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

const DebateArgumentTopDiv = styled.div`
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
  /* background-color: ${(props) => props.theme.color.degree_3}; */
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const DebateArgumentUserImg = styled.img`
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

const ArgumentOptionDiv = styled.div`
  width: 50%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const DebateArgumentContentDiv = styled.div`
  width: 100%;
  /* height: 100%; */
  min-height: 20px;
  padding: 1vh;
  /* border: 1px solid red; */
`;

const ArgumentDateDiv = styled.div`
  width: 60%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* padding-right: 2vh; */
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const DebateArgumentLikeDiv = styled.div`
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

const DebateArgumentDislikeDiv = styled.div`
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

const DebateArgumentTextDiv = styled.div`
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

const DebateArgumentBottomDiv = styled.div`
  width: 100%;
  height: 30px;
  /* max-height: 30%; */
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  /* border: 1px solid red; */
`;

const DebateArgumentLikeDislikeDiv = styled.div`
  width: 50%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const DebateArgumentReplyDiv = styled.div`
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

const ReplyArgumentDiv = styled.div`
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

const ReplyArgumentMoreDiv = styled.div`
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

const ReplyArgumentCloseDiv = styled.div`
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

export default Argument;
