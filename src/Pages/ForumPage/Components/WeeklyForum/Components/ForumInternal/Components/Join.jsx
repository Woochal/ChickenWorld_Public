import styled from 'styled-components';
import { useEffect, useState } from 'react';
import SDiv from '../../../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import Modal from '../../../../../../../components/common/Modal';
import { isLoggedInRecoil } from '../../../../../../../Atom/LoginAtom';
import { useRecoilState, useRecoilValue } from 'recoil';
import { selectedSideRecoil } from '../../../../../../../Atom/ForumAtom';
import { setUserDebateSideAPI, getDebateUserDataAPI, getDebateSideDataAPI } from '@/api/forum';
import { useQuery, useQueryClient } from '@tanstack/react-query';

const Join = () => {
  const theme = useTheme();
  const [isLoggedIn] = useRecoilState(isLoggedInRecoil);
  const currentSide = useRecoilValue(selectedSideRecoil);
  const [joinModal, setJoinModal] = useState(false);
  const queryClient = useQueryClient();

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

  const {
    data: debateSideData = {
      people: 0,
      totalBettingAmount: 0,
    },
  } = useQuery({
    queryKey: ['forumDebateSideData', currentSide],
    queryFn: () => getDebateSideDataAPI(currentSide),
  });

  const handleJoinClick = async () => {
    try {
      const response = await setUserDebateSideAPI({
        side: currentSide,
      });
      queryClient.invalidateQueries({ queryKey: ['forumDebateSideData', currentSide] });
      queryClient.invalidateQueries({ queryKey: ['forumUserDebateData'] });
    } catch (error) {
      console.error(error);
    }
    setJoinModal(false);
  };

  return (
    <Container>
      {joinModal && !isLoggedIn && (
        <Modal
          isOpen={joinModal}
          setIsOpen={setJoinModal}
          buttonTextLeft="돌아가기"
          buttonTextRight="로그인"
        >
          신분증이 필요한 서비스입니다!
        </Modal>
      )}

      {joinModal && isLoggedIn && userDebateData.side === undefined && (
        <Modal
          isOpen={joinModal}
          setIsOpen={setJoinModal}
          height="42vh"
          buttonHeight="20%"
          buttonTextLeft="취소"
          buttonTextRight="합류하기"
          buttonTextRightOnClick={handleJoinClick}
        >
          <JoinContainer>
            <JoinTitle>{currentSide ? '찬성파' : '반대파'}에 합류하시겠습니까?</JoinTitle>
            <JoinContent>
              합류하시면 해당 주차 동안에는 <br /> 진영 변경이 불가능합니다!
            </JoinContent>
          </JoinContainer>
        </Modal>
      )}
      <Content>
        <JoinAmount>인원 수 - {debateSideData.people}명</JoinAmount>
        <JoinButton>
          <SDiv
            width="100%"
            height="100%"
            innerHeight="80%"
            borderRadius="10px"
            backgroundColor={theme.color.sub3}
            shadowColor={theme.color.sub3_shadow}
            textColor={theme.color.white}
            onClick={() => setJoinModal(true)}
            hoverAnimation={false}
            disabled={userDebateData?.side !== undefined}
          >
            <ViewChangeButtonText>
              {' '}
              {userDebateData?.side === undefined
                ? '합류하기'
                : currentSide === userDebateData?.side
                  ? '합류완료'
                  : '합류불가'}
            </ViewChangeButtonText>
          </SDiv>
        </JoinButton>
      </Content>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  min-height: 60px;
  position: relative;
  display: flex;
  justify-content: end;
  border-radius: 10px;
  /* background-color: ${(props) => props.theme.color.black_bright}; */
`;

const Content = styled.div`
  width: 100%;
  min-width: 100px;
  height: 100%;
  padding: 8px 12px;
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  color: ${(props) => props.theme.color.black};
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => props.theme.color.sub5};
  border: 2px solid ${(props) => props.theme.color.black};
  border-radius: 20px;
`;

const JoinAmount = styled.div`
  width: 70%;
  height: 100%;
  display: flex;
  align-items: center;
`;

const JoinButton = styled.div`
  width: 30%;
  height: 100%;
  display: flex;
  align-items: center;
`;

const ViewChangeButtonText = styled.div`
  /* font-size: ${(props) => props.theme.fontSizesVH.TextS}; */
  color: ${(props) => props.theme.color.black};
`;

const JoinContainer = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const JoinTitle = styled.div`
  width: 100%;
  height: 50%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 2vw, 30px);
`;

const JoinContent = styled.div`
  width: 100%;
  height: 40%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1.5vw, 20px);
  text-align: center;
  margin-bottom: 5%;
`;

export default Join;
