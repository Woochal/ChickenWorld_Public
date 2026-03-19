import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { getDebateBettingResultAPI } from '@/api/forum';
import { useRecoilValue } from 'recoil';
import { selectedDebateIdRecoil } from '../../../../../Atom/ForumAtom';

const BettingHistory = () => {
  const selectedDebateId = useRecoilValue(selectedDebateIdRecoil);

  const {
    data: debateBettingResultData = {
      hasBetting: false,
      win: undefined,
      totalBettingAmount: 0,
      dividendPercent: 0,
      earnings: 0,
      coin: 0,
    },
  } = useQuery({
    queryKey: ['forumDebateBettingResultData', selectedDebateId],
    queryFn: () => getDebateBettingResultAPI(selectedDebateId),
  });

  return (
    <Container>
      <RowDiv>
        <RowTitle>승패예측</RowTitle>
        <RowText>
          {debateBettingResultData.hasBetting
            ? debateBettingResultData.win
              ? '성공'
              : '실패'
            : '참여안함'}
        </RowText>
      </RowDiv>
      <RowDiv>
        <RowTitle>배팅한 코인</RowTitle>
        <RowText>{debateBettingResultData.totalBettingAmount} 코인</RowText>
      </RowDiv>
      <RowDiv>
        <RowTitle>배당률</RowTitle>
        <RowText>{debateBettingResultData.dividendPercent}%</RowText>
      </RowDiv>
      <RowDiv>
        <RowTitle>배팅 결과</RowTitle>
        <RowText>
          {debateBettingResultData.win
            ? debateBettingResultData.earnings
            : -debateBettingResultData.totalBettingAmount}{' '}
          코인
        </RowText>
      </RowDiv>
      <RowDiv style={{ borderBottom: 'none' }}>
        <RowTitle>나의 코인</RowTitle>
        <RowText>{debateBettingResultData.coin} 코인</RowText>
      </RowDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
`;

const RowDiv = styled.div`
  width: 100%;
  height: 100%;
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const RowTitle = styled.div`
  width: 20%;
  height: 100%;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub_dark};
  border-right: 2px solid ${(props) => props.theme.color.black};
`;

const RowText = styled.div`
  width: 80%;
  height: 100%;
  justify-content: end;
  align-items: center;
  padding-right: 2vh;
`;

export default BettingHistory;
