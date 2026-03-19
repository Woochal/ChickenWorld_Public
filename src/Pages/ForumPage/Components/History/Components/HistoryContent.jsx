import React from 'react';
import styled from 'styled-components';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { useState } from 'react';
import AIDescription from './AIDescription';
import BettingHistory from './BettingHistory';
import DebateLog from './DebateLog';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { getDebateResultAPI } from '@/api/forum';
import { useRecoilValue } from 'recoil';
import { selectedDebateIdRecoil } from '../../../../../Atom/ForumAtom';

const HistoryContent = () => {
  const theme = useTheme();

  const [selected, setSelected] = useState(0);
  const selectedDebateId = useRecoilValue(selectedDebateIdRecoil);
  const queryClient = useQueryClient();

  const {
    data: debateResultData = {
      winner: '',
      agreeDescription: '',
      disagreeDescription: '',
      conclusion: '',
    },
  } = useQuery({
    queryKey: ['forumDebateResultData', selectedDebateId],
    queryFn: () => getDebateResultAPI(selectedDebateId),
  });

  return (
    <Container>
      <SDiv
        width="50%"
        height="95%"
        innerHeight="95%"
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        textColor={theme.color.black}
        textSize="clamp(15px, 1.5vw, 20px)"
        outline="2.5px"
        boxShadowOffset="3px"
        borderRadius="20px"
        scale="3px"
      >
        <InnerContainer>
          <Title>제 22회 치킨토론 결과</Title>
          <ButtonDiv>
            <SDiv
              width="30%"
              height="95%"
              innerHeight="80%"
              backgroundColor={selected === 0 ? theme.color.sub3 : theme.color.sub_dark}
              shadowColor={selected === 0 ? theme.color.sub3_shadow : theme.color.sub5_dark_shadow}
              textColor={theme.color.black}
              textSize="clamp(15px, 1.5vw, 20px)"
              outline="2.5px"
              boxShadowOffset="3px"
              borderRadius="20px"
              scale="3px"
              onClick={() => setSelected(0)}
            >
              AI 판정 결과
            </SDiv>
            <SDiv
              width="30%"
              height="95%"
              innerHeight="80%"
              backgroundColor={selected === 1 ? theme.color.sub3 : theme.color.sub_dark}
              shadowColor={selected === 1 ? theme.color.sub3_shadow : theme.color.sub5_dark_shadow}
              textColor={theme.color.black}
              textSize="clamp(15px, 1.5vw, 20px)"
              outline="2.5px"
              boxShadowOffset="3px"
              borderRadius="20px"
              scale="3px"
              onClick={() => {
                setSelected(1);
                queryClient.invalidateQueries({
                  queryKey: ['forumDebateBettingResultData', selectedDebateId],
                });
              }}
            >
              베팅 내역
            </SDiv>
            <SDiv
              width="30%"
              height="95%"
              innerHeight="80%"
              backgroundColor={selected === 2 ? theme.color.sub3 : theme.color.sub_dark}
              shadowColor={selected === 2 ? theme.color.sub3_shadow : theme.color.sub5_dark_shadow}
              textColor={theme.color.black}
              textSize="clamp(15px, 1.5vw, 20px)"
              outline="2.5px"
              boxShadowOffset="3px"
              borderRadius="20px"
              scale="3px"
              onClick={() => setSelected(2)}
            >
              토론 로그
            </SDiv>
          </ButtonDiv>
          <Content>
            {selected === 0 && <AIDescription data={debateResultData} />}
            {selected === 1 && <BettingHistory />}
            {selected === 2 && <DebateLog />}
          </Content>
        </InnerContainer>
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: calc(100% - 70px);
  justify-content: center;
  align-items: center;
  margin-top: 70px;
  z-index: 1;
`;

const InnerContainer = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  padding: 0% 5%;
  /* gap: 3%; */
`;

const Title = styled.div`
  width: 100%;
  height: 13%;
  margin-top: 3%;
  margin-bottom: 2%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 2vw, 30px);
  background-color: ${(props) => props.theme.color.sub5};
  border-radius: 20px;
  border: 2px solid ${(props) => props.theme.color.black};
`;

const ButtonDiv = styled.div`
  width: 100%;
  height: 10%;
  /* border-radius: 20px; */
  justify-content: space-between;
  padding: 0% 3%;
  margin-bottom: 3%;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const Content = styled.div`
  width: 100%;
  height: 65%;
  background-color: ${(props) => props.theme.color.sub5};
  border-radius: 20px;
  margin-bottom: 3%;
  overflow: hidden;
  border: 2px solid ${(props) => props.theme.color.black};
`;

export default HistoryContent;
