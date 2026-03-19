import React, { useEffect, useState } from 'react';
import { useRecoilState } from 'recoil';
import { userDataRecoil } from '../../../Atom/UserDataAtom';
import styled from 'styled-components';
import DefaultProfile from '../../../assets/images/profile_mid.png';
import SDivDown from '../../../components/common/SDivDown';
import SDiv from '../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import {
  getUserActivityCountAPI,
  getUserProfileAPI,
  postUserDataAPI,
} from '@/api/auth';
import { useQuery, useQueryClient } from '@tanstack/react-query';

const Profile = () => {
  const {
    data: userActivityCount = {
      scoreCount: 0,
      commentCount: 0,
      arenaCount: 0,
    },
  } = useQuery({
    queryKey: ['userActivityCount'],
    queryFn: () => getUserActivityCountAPI(),
  });

  const queryClient = useQueryClient();
  const [userData, setUserData] = useRecoilState(userDataRecoil);
  const [editUserData, setEditUserData] = useState(userData);
  const theme = useTheme();
  const [degree, setDegree] = useState({});
  const [nextDegree, setNextDegree] = useState('');
  const [onEdit, setOnEdit] = useState(false);
  const degreeNameList = [
    '치킨초등생',
    '치킨중등생',
    '치킨고등생',
    '치킨학부생',
    '치킨석사',
    '치킨박사',
    '치킨명예박사',
    '치킨마스터',
  ];
  const degreeList = [
    {
      scoreCount: 5,
      commentCount: 3,
      arenaCount: 1,
    },
    {
      scoreCount: 10,
      commentCount: 6,
      arenaCount: 2,
    },
    {
      scoreCount: 20,
      commentCount: 12,
      arenaCount: 3,
    },
    {
      scoreCount: 60,
      commentCount: 40,
      arenaCount: 4,
    },
    {
      scoreCount: 100,
      commentCount: 60,
      arenaCount: 6,
    },
    {
      scoreCount: 200,
      commentCount: 80,
      arenaCount: 10,
    },
    {
      scoreCount: 300,
      commentCount: 120,
      arenaCount: 20,
    },
  ];

  useEffect(() => {
    degreeList.map((item, index) => {
      if (userData?.degree === degreeNameList[index]) {
        setDegree(item);
        if (index !== degreeList.length - 1) {
          setNextDegree(degreeNameList[index + 1]);
        } else {
          setNextDegree('당신은 이미 최고 등급입니다.');
        }
      }
    });
  }, [userData]);

  const editProfileHandler = () => {
    if (onEdit) {
      setOnEdit(false);
    } else {
      setOnEdit(true);
    }
  };

  const saveProfileHandler = async () => {
    if (editUserData.nickname === '') {
      alert('닉네임을 입력해주세요.');
      return;
    }
    setOnEdit(false);
    const dataToSend = {
      ...editUserData,
      age: editUserData.age === '' ? null : parseInt(editUserData.age),
    };
    const response = await postUserDataAPI(dataToSend);
    queryClient.invalidateQueries({ queryKey: ['userData'] });
  };

  return (
    <Container>
      <SDivDown
        width="90%"
        height="260px"
        innerHeight="94.5%"
        backgroundColor={theme.color.white}
        shadowColor={theme.color.base5}
        textColor={theme.color.black}
        textSize="1.3rem"
        outline="2.5px"
        flexDirection="row"
        boxShadowOffset="0px"
        overflow="visible"
      >
        <div
          style={{ width: '100%', height: '80%', alignItems: 'center', justifyContent: 'center' }}
        >
          <ProfileLeftDiv>
            <ProfileImg src={DefaultProfile} />
            <UserDegree>{userData?.degree}</UserDegree>
          </ProfileLeftDiv>
          <ProfileRightDiv>
            <UserNickname>
              이름 :
              <ProfileInputContainer>
                {onEdit === true ? (
                  <ProfileInput
                    type="text"
                    value={editUserData?.nickname}
                    onChange={(e) => setEditUserData({ ...editUserData, nickname: e.target.value })}
                  />
                ) : (
                  <div style={{ width: '100%', paddingLeft: '10px' }}> {userData?.nickname}</div>
                )}
              </ProfileInputContainer>
            </UserNickname>
            <UserAge>
              {' '}
              나이 :
              <ProfileInputContainer>
                {onEdit === true ? (
                  <ProfileInput
                    type="number"
                    min="0"
                    max="100"
                    value={editUserData?.age}
                    onChange={(e) => setEditUserData({ ...editUserData, age: e.target.value })}
                  />
                ) : (
                  <div style={{ width: '100%', paddingLeft: '10px' }}>
                    {' '}
                    {userData?.age || '비밀'}
                  </div>
                )}
              </ProfileInputContainer>
            </UserAge>
            <UserGender>
              {' '}
              성별 :
              <ProfileInputContainer>
                {onEdit === true ? (
                  <RadioGroup>
                    <RadioLabel>
                      <RadioInput
                        type="radio"
                        name="gender"
                        value="남성"
                        checked={editUserData?.gender === '남성'}
                        onChange={(e) =>
                          setEditUserData({ ...editUserData, gender: e.target.value })
                        }
                      />{' '}
                      남성
                    </RadioLabel>
                    <RadioLabel>
                      <RadioInput
                        type="radio"
                        name="gender"
                        value="여성"
                        checked={editUserData?.gender === '여성'}
                        onChange={(e) =>
                          setEditUserData({ ...editUserData, gender: e.target.value })
                        }
                      />{' '}
                      여성
                    </RadioLabel>
                  </RadioGroup>
                ) : (
                  <div style={{ width: '100%', paddingLeft: '10px' }}>
                    {userData?.gender || '비밀'}
                  </div>
                )}
              </ProfileInputContainer>
            </UserGender>
          </ProfileRightDiv>
        </div>
      </SDivDown>
      <ButtonDiv>
        <CoinDiv>보유 코인 : {userData?.coin}</CoinDiv>
        <SDiv
          width="20%"
          height="40px"
          innerHeight="80%"
          textColor={theme.color.black}
          backgroundColor={theme.color.base3}
          shadowColor={theme.color.base5}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          borderRadius="10px"
          hoverAnimation={false}
          onClick={editProfileHandler}
          style={{ marginRight: '10px' }}
        >
          {onEdit ? '취소하기' : '편집하기'}
        </SDiv>
        <SDiv
          width="20%"
          height="40px"
          innerHeight="80%"
          textColor={theme.color.white}
          backgroundColor={!onEdit ? theme.color.base6 : theme.color.main_bright}
          shadowColor={!onEdit ? theme.color.base6 : theme.color.main_dark}
          outline="2.5px"
          boxShadowOffset="5px"
          childrenFlexDirection="row"
          borderRadius="10px"
          hoverAnimation={false}
          onClick={saveProfileHandler}
        >
          저장하기
        </SDiv>
      </ButtonDiv>

      <DegreeDiv>
        {/* <DegreeTitle>현재 등급 - {userData?.degree}</DegreeTitle> */}
        <DegreeContent>
          <DegreeTitle>{nextDegree ? `${nextDegree}까지` : '최고 등급'}</DegreeTitle>
          <DegreeContentRow>
            <DegreeContentRowLabel>
              <DegreeContentRowTitle>평가</DegreeContentRowTitle>
              <DegreeContentRowCount>
                {userActivityCount.scoreCount}/{degree.scoreCount}
              </DegreeContentRowCount>
            </DegreeContentRowLabel>
            <SDivDown
              width="90%"
              height="30%"
              innerHeight="70%"
              backgroundColor={theme.color.white}
              shadowColor={theme.color.base5}
              textColor={theme.color.black}
              textSize="1.3rem"
              outline="2px"
              flexDirection="row"
              boxShadowOffset="0px"
              overflow="visible"
            >
              <ProgressBarContainer>
                <ProgressBar
                  width={`${Math.min((userActivityCount.scoreCount / degree.scoreCount) * 100, 100)}%`}
                />
              </ProgressBarContainer>
            </SDivDown>
          </DegreeContentRow>
          <DegreeContentRow>
            <DegreeContentRowLabel>
              <DegreeContentRowTitle>코멘트</DegreeContentRowTitle>
              <DegreeContentRowCount>
                {userActivityCount.commentCount}/{degree.commentCount}
              </DegreeContentRowCount>
            </DegreeContentRowLabel>
            <SDivDown
              width="90%"
              height="30%"
              innerHeight="70%"
              backgroundColor={theme.color.white}
              shadowColor={theme.color.base5}
              textColor={theme.color.black}
              textSize="1.3rem"
              outline="2px"
              flexDirection="row"
              boxShadowOffset="0px"
              overflow="visible"
            >
              <ProgressBarContainer>
                <ProgressBar
                  width={`${Math.min((userActivityCount.commentCount / degree.commentCount) * 100, 100)}%`}
                />
              </ProgressBarContainer>
            </SDivDown>
          </DegreeContentRow>
          <DegreeContentRow>
            <DegreeContentRowLabel>
              <DegreeContentRowTitle>투기장</DegreeContentRowTitle>
              <DegreeContentRowCount>
                {userActivityCount.arenaCount}/{degree.arenaCount}
              </DegreeContentRowCount>
            </DegreeContentRowLabel>
            <SDivDown
              width="90%"
              height="30%"
              innerHeight="70%"
              backgroundColor={theme.color.white}
              shadowColor={theme.color.base5}
              textColor={theme.color.black}
              textSize="1.3rem"
              outline="2px"
              flexDirection="row"
              boxShadowOffset="0px"
              overflow="visible"
            >
              <ProgressBarContainer>
                <ProgressBar
                  width={`${Math.min((userActivityCount.arenaCount / degree.arenaCount) * 100, 100)}%`}
                />
              </ProgressBarContainer>
            </SDivDown>
          </DegreeContentRow>
        </DegreeContent>
      </DegreeDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  /* height: 200px; */
  flex-grow: 1;
  flex-direction: column;
  align-items: center;
  padding-top: 30px;
  background-color: ${(props) => props.theme.color.white};
  border-radius: 20px;
  z-index: 10;
  /* border-bottom: 2px solid ${(props) => props.theme.color.black}; */
  /* border: 1px solid black; */
`;

const ProfileLeftDiv = styled.div`
  width: 40%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* border-right: 1px solid ${(props) => props.theme.color.base5}; */
  /* border: 1px solid black; */
`;

const ProfileRightDiv = styled.div`
  width: 60%;
  height: 100%;
  flex-direction: column;
  padding: 20px 20px;
  justify-content: space-between;
`;

const ProfileImg = styled.img`
  width: 110px;
  height: 110px;
  border-radius: 50%;
  object-fit: cover;
  background-color: ${(props) => props.theme.color.white};
  border: 2px solid ${(props) => props.theme.color.black};
`;

const UserDegree = styled.div`
  width: 100%;
  justify-content: center;
  align-items: center;
  margin-top: 10px;
  /* border: 1px solid black; */
`;

const UserNickname = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const UserAge = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const UserGender = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid black; */
`;

const ProfileInputContainer = styled.div`
  width: 75%;
  height: 40px;
  justify-content: end;
  align-items: center;
  /* border: 1px solid black; */
`;

const ProfileInput = styled.input`
  width: 90%;
  height: 40px;
  border-radius: 7px;
  outline-color: ${(props) => props.theme.color.main};
  padding-left: 10px;
  /* border: 1px solid black; */
`;

const ButtonDiv = styled.div`
  width: 100%;
  height: 70px;
  align-items: center;
  justify-content: end;
  padding-right: 40px;
  margin-bottom: 10px;
  /* border: 1px solid black; */
`;

const CoinDiv = styled.div`
  flex: 1;
  height: 100%;
  align-items: center;
  padding-left: 30px;
  /* border: 1px solid black; */
`;

const DegreeDiv = styled.div`
  width: 100%;
  height: 220px;
  /* flex-direction: column; */
  justify-content: center;
  align-items: center;
  /* border: 1px solid black; */
`;

const DegreeTitle = styled.div`
  width: 90%;
  /* height: 50%; */
  align-items: center;
  position: relative;
  bottom: 10px;
  font-size: ${(props) => props.theme.fontSizes.TextXL};
  /* border: 1px solid black; */
`;

const DegreeContent = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  /* border: 1px solid black; */
`;

const DegreeContentRow = styled.div`
  width: 100%;
  height: 33%;
  align-items: center;
  justify-content: space-between;
  flex-direction: column;
  margin-bottom: 10px;
  /* border: 1px solid black; */
`;

const DegreeContentRowLabel = styled.div`
  width: 100%;
  height: 30px;
  align-items: center;
  justify-content: space-between;
`;

const DegreeContentRowTitle = styled.div`
  width: 100%;
  height: 30px;
  align-items: center;
  justify-content: start;
  padding-left: 30px;
  /* border: 1px solid black; */
`;

const DegreeContentRowCount = styled.div`
  width: 100%;
  height: 30px;
  align-items: center;
  justify-content: end;
  padding-right: 50px;
  /* border: 1px solid black; */
`;

const ProgressBarContainer = styled.div`
  width: 100%;
  height: 100%;
  align-items: center;
  justify-content: start;
  overflow: hidden;
  /* border: 1px solid black; */
`;

const ProgressBar = styled.div`
  width: ${(props) => props.width};
  height: 100%;
  background-color: ${(props) => props.theme.color.main_bright};
  border-radius: 5px;
  transition: width 0.3s ease-in-out;
  outline: ${(props) => (props.width !== '0%' ? '2px solid black' : 'none')};
`;

const RadioGroup = styled.div`
  gap: 10px;
  width: 100%;
  justify-content: center;
`;

const RadioLabel = styled.label`
  display: flex;
  align-items: center;
  gap: 5px;
  cursor: pointer;
`;

const RadioInput = styled.input`
  appearance: none;
  width: 16px;
  height: 16px;
  border: 2px solid ${(props) => props.theme.color.base5};
  border-radius: 50%;
  outline: none;
  cursor: pointer;
  position: relative;

  &:checked {
    border-color: ${(props) => props.theme.color.main};
    &:after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
      width: 8px;
      height: 8px;
      border-radius: 50%;
      background-color: ${(props) => props.theme.color.main};
    }
  }

  &:hover {
    border-color: ${(props) => props.theme.color.main};
  }
`;

export default Profile;
