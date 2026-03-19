import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getDebateDataCurrentAPI } from '@/api/forum';

const BoardCurrent = () => {
  const theme = useTheme();
  const navigate = useNavigate();

  const { data: debateDataCurrent = {} } = useQuery({
    queryKey: ['debateDataCurrent'],
    queryFn: () => getDebateDataCurrentAPI(),
    // refetchInterval: 10000, // 10초 간격
    // staleTime: 5000, // 5초 동안은 신선한 데이터로 간주
    // // 캐시된 데이터가 있으면 먼저 보여주고 백그라운드에서 업데이트
    // refetchOnMount: "always"
  });

  return (
    <Container>
      <HistoryTopicDiv>
        <HistoryTopicTitle>제 {debateDataCurrent.round}회 치킨토론 주제</HistoryTopicTitle>
        <HistoryTopicContent>{debateDataCurrent.topic}</HistoryTopicContent>
      </HistoryTopicDiv>
      <HistoryDateDiv>
        <HistoryDateTitle>기간</HistoryDateTitle>
        <HistoryDateContent>
          {debateDataCurrent.startDate?.substring(0, 10)} ~{' '}
          {debateDataCurrent.endDate?.substring(0, 10)}
        </HistoryDateContent>
      </HistoryDateDiv>
      <MoneyLineDiv>
        <MoneyLineTitle>배팅 현황</MoneyLineTitle>
        <MoneyLineContent>
          <MoneyLineInfo>
            <MoneyLineDisagreePercent>반대</MoneyLineDisagreePercent>
            <MoneyLineAgreePercent>찬성</MoneyLineAgreePercent>
          </MoneyLineInfo>
          <MoneyLine>
            <MoneyLineDisagree
              isNone={
                debateDataCurrent.moneyLineDisagreePercent === 0 &&
                debateDataCurrent.moneyLineAgreePercent === 0
              }
              width={`${debateDataCurrent.moneyLineDisagreePercent}%`}
            >
              {debateDataCurrent.moneyLineDisagreePercent}%
            </MoneyLineDisagree>
            <MoneyLineAgree
              isNone={
                debateDataCurrent.moneyLineDisagreePercent === 0 &&
                debateDataCurrent.moneyLineAgreePercent === 0
              }
              width={`${debateDataCurrent.moneyLineAgreePercent}%`}
            >
              {debateDataCurrent.moneyLineAgreePercent}%
            </MoneyLineAgree>
          </MoneyLine>
          <MoneyLineInfo>
            <MoneyLineDisagreePercent>
              {debateDataCurrent.moneyLineDisagreeCoin} 코인
            </MoneyLineDisagreePercent>
            <MoneyLineAgreePercent>
              {debateDataCurrent.moneyLineAgreeCoin} 코인
            </MoneyLineAgreePercent>
          </MoneyLineInfo>
        </MoneyLineContent>
      </MoneyLineDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  z-index: 2;
`;

const HistoryTopicDiv = styled.div`
  width: 100%;
  height: 40%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub_dark};
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const HistoryTopicTitle = styled.div`
  width: 100%;
  height: 30%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const HistoryTopicContent = styled.div`
  width: 100%;
  height: 70%;
  justify-content: center;
  align-items: center;
  font-size: clamp(20px, 3vw, 30px);
  font-family: 'CookieRun-Bold';
  text-align: center;
  word-break: keep-all;
  padding: 0 3vh;
  background-color: ${(props) => props.theme.color.sub5};
`;

const HistoryDateDiv = styled.div`
  width: 100%;
  height: 20%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub_dark};
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const HistoryDateTitle = styled.div`
  width: 100%;
  height: 4vh;
  justify-content: center;
  align-items: center;
  font-size: clamp(13px, 1.5vw, 18px);
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const HistoryDateContent = styled.div`
  width: 100%;
  flex-grow: 1;
  /* height: 70%; */
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  text-align: center;
  word-break: keep-all;
  padding: 0 3vh;
  background-color: ${(props) => props.theme.color.sub5};
`;

const MoneyLineDiv = styled.div`
  width: 100%;
  height: 40%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const MoneyLineTitle = styled.div`
  width: 100%;
  height: 4vh;
  justify-content: center;
  align-items: center;
  font-size: clamp(13px, 1.5vw, 18px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const MoneyLineContent = styled.div`
  width: 100%;
  flex-grow: 1;
  /* height: 80%; */
  flex-direction: column;
  justify-content: center;
  align-items: center;
  font-size: clamp(13px, 1.3vw, 15px);
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const MoneyLineInfo = styled.div`
  width: 100%;
  height: 20%;
  justify-content: center;
  align-items: center;
  padding: 0 1vh;
`;

const MoneyLineAgreePercent = styled.div`
  width: 100%;
  height: 100%;
  justify-content: end;
  align-items: center;
`;

const MoneyLineDisagreePercent = styled.div`
  width: 100%;
  height: 100%;
  align-items: center;
`;

const MoneyLine = styled.div`
  width: 100%;
  height: 40%;
  /* position: relative; */
  justify-content: center;
  align-items: center;
  /* padding: 0 0.5vh; */
  /* background-color: ${(props) => props.theme.color.sub_dark}; */
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const MoneyLineAgree = styled.div`
  width: ${(props) => (props.isNone ? '100%' : props.width)};
  min-width: 50px;
  height: 80%;
  justify-content: end;
  padding-right: 1vh;
  align-items: center;
  background-color: ${(props) => props.theme.color.money_blue};
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-left: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const MoneyLineDisagree = styled.div`
  width: ${(props) => (props.isNone ? '100%' : props.width)};
  min-width: 50px;
  height: 80%;
  padding-left: 1vh;
  align-items: center;
  background-color: ${(props) => props.theme.color.money_red};
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

export default BoardCurrent;
