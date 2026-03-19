import styled from 'styled-components';
import { useEffect, useState } from 'react';
import SDiv from '../../../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import Modal from '../../../../../../../components/common/Modal';
import { isLoggedInRecoil } from '../../../../../../../Atom/LoginAtom';
import { useRecoilState, useRecoilValue } from 'recoil';
import { selectedSideRecoil } from '../../../../../../../Atom/ForumAtom';
import { useQuery } from '@tanstack/react-query';
import {
  getDebateUserDataAPI,
  getDebateSideDataAPI,
  addUserDebateBettingAPI,
} from '@/api/forum';
import { useMutation, useQueryClient } from '@tanstack/react-query';

const Betting = () => {
  const theme = useTheme();
  const currentSide = useRecoilValue(selectedSideRecoil);
  const [isLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [bettingModal, setBettingModal] = useState(false);
  const [bettingAmount, setBettingAmount] = useState(0);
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

  const handleBettingClick = async () => {
    try {
      const response = await addUserDebateBettingAPI({
        bettingAmount: bettingAmount,
      });

      // 베팅 성공 후 데이터 갱신
      queryClient.invalidateQueries({ queryKey: ['forumDebateSideData', currentSide] });
      queryClient.invalidateQueries({ queryKey: ['forumUserDebateData'] });
      queryClient.invalidateQueries({ queryKey: ['debateDataCurrent'] });
    } catch (error) {
      console.error(error);
    }
    setBettingModal(false);
    setBettingAmount(0);
  };

  return (
    <Container>
      {/* 로그인 안 되어 있으면 로그인 모달 띄우기 */}
      {bettingModal && !isLoggedIn && (
        <Modal
          isOpen={bettingModal}
          setIsOpen={setBettingModal}
          buttonTextLeft="돌아가기"
          buttonTextRight="로그인"
        >
          신분증이 필요한 서비스입니다!
        </Modal>
      )}

      {/* 로그인 되어 있지만 진영 선택을 아직 안했을 경우*/}
      {bettingModal && isLoggedIn && userDebateData.side === undefined && (
        <Modal
          isOpen={bettingModal}
          setIsOpen={setBettingModal}
          buttonTextLeft="돌아가기"
          // buttonTextRight="합류하기"
          buttonTextRight="확인"
          height="32vh"
          buttonHeight="20%"
          buttonTextRightOnClick={() => {
            setBettingModal(false);
            // setUserSide(["월요일", "수요일", "금요일"].includes(koreanDate.day) ? "right" : "left");
          }}
        >
          <ModalContent>
            {currentSide ? '찬성파' : '반대파'}에 합류해야지만 <br /> 베팅을 할 수 있어요!
          </ModalContent>
        </Modal>
      )}

      {/* 로그인 되어 있고 진영 선택을 했을 경우*/}
      {bettingModal && isLoggedIn && userDebateData.side === currentSide && (
        <Modal
          isOpen={bettingModal}
          setIsOpen={setBettingModal}
          height="42vh"
          buttonHeight="20%"
          buttonTextLeft="취소"
          buttonTextRight="베팅하기"
          buttonTextRightOnClick={handleBettingClick}
          //   isLoading={scoreMutation.isLoading}
        >
          <BettingContainer>
            <BettingTitle>베팅하기</BettingTitle>
            <BettingInfo>
              <CoinRemainder>
                <InfoTitle>보유 코인 :</InfoTitle>
                <InfoContent>{userDebateData.coin} 코인</InfoContent>
              </CoinRemainder>
              <CoinCumulative>
                <InfoTitle>누적 베팅 코인 :</InfoTitle>
                <InfoContent>{userDebateData.bettingAmount} 코인</InfoContent>
              </CoinCumulative>
              <CoinBetting>
                <InfoTitle>베팅할 코인 :</InfoTitle>
                <BettingInput
                  type="number"
                  value={bettingAmount}
                  onChange={(e) => {
                    const value = parseInt(e.target.value, 10) || 0;
                    if (value > userDebateData.coin) {
                      setBettingAmount(userDebateData.coin);
                    } else if (value < 1) {
                      setBettingAmount(value === 0 ? '' : 1);
                    } else {
                      setBettingAmount(value);
                    }
                  }}
                  max={userDebateData.coin}
                  min="1"
                />
                <InfoContent style={{ width: 'fit-content' }}> 코인</InfoContent>
              </CoinBetting>
            </BettingInfo>
          </BettingContainer>
        </Modal>
      )}
      <Content>
        <BettingAmount>베팅 현황 - {debateSideData.totalBettingAmount}코인</BettingAmount>
        <BettingButton>
          <SDiv
            width="100%"
            height="100%"
            innerHeight="80%"
            borderRadius="10px"
            backgroundColor={theme.color.sub3}
            shadowColor={theme.color.sub3_shadow}
            textColor={theme.color.white}
            onClick={() => setBettingModal(true)}
            hoverAnimation={false}
          >
            <ViewChangeButtonText>
              {currentSide !== userDebateData?.side ? '베팅불가' : '베팅하기'}
            </ViewChangeButtonText>
          </SDiv>
        </BettingButton>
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

const BettingAmount = styled.div`
  width: 70%;
  height: 100%;
  display: flex;
  align-items: center;
`;

const BettingButton = styled.div`
  width: 30%;
  height: 100%;
  display: flex;
  align-items: center;
`;

const ViewChangeButtonText = styled.div`
  /* font-size: ${(props) => props.theme.fontSizesVH.TextS}; */
  color: ${(props) => props.theme.color.black};
`;

const BettingContainer = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 5%;
`;

const BettingTitle = styled.div`
  width: 100%;
  height: 20%;
  justify-content: center;
  align-items: center;
  margin-bottom: 3%;
  font-size: clamp(10px, 2vw, 30px);
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const BettingInfo = styled.div`
  width: 100%;
  height: 60%;
  flex-direction: column;
  align-items: center;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const CoinRemainder = styled.div`
  width: 80%;
  height: 30%;
  align-items: center;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const CoinCumulative = styled.div`
  width: 80%;
  height: 30%;
  align-items: center;
`;

const CoinBetting = styled.div`
  width: 80%;
  height: 30%;
  align-items: center;
`;

const InfoTitle = styled.div`
  width: 40%;
  height: 100%;
  align-items: center;
  font-size: clamp(10px, 1.5vw, 20px);
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const InfoContent = styled.div`
  width: 60%;
  height: 100%;
  justify-content: end;
  align-items: center;
  font-size: clamp(10px, 1.5vw, 20px);
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const BettingInput = styled.input`
  flex: 1;
  min-width: 0;
  height: 90%;
  text-align: end;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  border-radius: 10px;
  padding: 0.5vw;
  margin-left: 5%;
  margin-right: 8px;
  outline: 2px solid ${(props) => props.theme.color.black};
  border: none;

  /* 숫자 입력 화살표 제거 */
  &::-webkit-outer-spin-button,
  &::-webkit-inner-spin-button {
    -webkit-appearance: none;
    margin: 0;
  }

  &:focus {
    outline: 1px solid ${(props) => props.theme.color.main_bright};
  }
`;

const ModalContent = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  padding: 0 10%;
  text-align: center;
`;
export default Betting;
