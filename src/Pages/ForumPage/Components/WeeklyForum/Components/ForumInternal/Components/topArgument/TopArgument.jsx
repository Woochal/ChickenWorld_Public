import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import DebateLikeClicked from '../../../../../../../../assets/images/chicken_like_clicked.png';
import DebateDisLikeClicked from '../../../../../../../../assets/images/chicken_dislike_clicked.png';
import DefaultProfile from '../../../../../../../../assets/images/profile_mid.png';
import Modal from '../../../../../../../../components/common/Modal';
import useReaction from '../../../../../../../../hooks/useReaction';
import { useTheme } from 'styled-components';
import { argumentLikeAPI, argumentDislikeAPI } from '@/api/forum';
import { useRecoilState } from 'recoil';
import { debateArgumentFilterRecoil } from '../../../../../../../../Atom/ForumAtom';
import { degreeColor } from '../../../../../../../../utils/degreeColor';
const ROWS_PER_PAGE = 10;

const TopArgument = ({ data, isLast }) => {
  const [argumentData, setArgumentData] = useState(data);
  const [isModalOpen, setIsModalOpen] = useState(false);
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

  useEffect(() => {
    setArgumentData(data);
  }, [data]);

  return (
    <>
      <DebateArgumentDiv isLast={isLast}>
        <DebateArgumentLeftDiv>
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
        </DebateArgumentLeftDiv>

        <DebateArgumentContentDiv>
          <DebateArgumentTextDiv>{argumentData?.content}</DebateArgumentTextDiv>
        </DebateArgumentContentDiv>

        <DebateArgumentRightDiv>
          <DebateArgumentLikeDiv>
            <img
              src={DebateLikeClicked}
              style={{ width: '20px', aspectRatio: '1', objectFit: 'cover', marginRight: '0.8vh' }}
            />
            {argumentData?.likes - argumentData?.disLikes}
          </DebateArgumentLikeDiv>
        </DebateArgumentRightDiv>
      </DebateArgumentDiv>
    </>
  );
};

const DebateArgumentDiv = styled.div`
  width: 100%;
  height: 33%;
  min-height: 10%;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  gap: 3%;
  box-sizing: content-box;
  border-bottom: 2px solid ${(props) => props.theme.color.black};
  ${(props) =>
    props.isLast &&
    `
    border-bottom: none;
  `}
`;

const DebateArgumentLeftDiv = styled.div`
  width: 20%;
  height: 100%;
  align-items: center;
  justify-content: space-between;
  /* border-right: 1px solid ${(props) => props.theme.color.base4}; */
  /* border: 1px solid red; */
`;

const UserProfileDiv = styled.div`
  width: 100%;
  max-width: 130px;
  height: 100%;
  align-items: center;
  background-color: ${(props) => props.backgroundColor};
  border-radius: 0 10px 10px 0;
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

const DebateArgumentContentDiv = styled.div`
  width: 60%;
  height: 100%;
  /* min-height: 20px; */
  align-items: center;
  /* padding: 1vh; */
  /* border: 1px solid red; */
`;

const DebateArgumentTextDiv = styled.div`
  width: 100%;
  height: auto;
  /* min-height: 40%; */
  font-family: 'SUIT-Regular';
  font-size: ${(props) => props.theme.fontSizes.TextS};
  text-overflow: ellipsis;
  overflow: hidden;
  word-break: break-all;
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  /* border: 1px solid red; */
`;

const DebateArgumentRightDiv = styled.div`
  width: 15%;
  height: 100%;
  /* max-height: 30%; */
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const DebateArgumentLikeDiv = styled.div`
  /* width: 45%; */
  width: fit-content;
  min-width: 70%;
  height: 100%;
  justify-content: center;
  align-items: center;
  padding: 0.5vh 1vh;
  font-size: ${(props) => props.theme.fontSizes.Caption};
  background-color: ${(props) => props.theme.color.base2};
  border-radius: 10px 0 0 10px;
`;

export default TopArgument;
