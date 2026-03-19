import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import BoardCurrent from './BoardCurrent';
import BoardHistory from './BoardHistory';

const Board = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [currentBoard, setCurrentBoard] = useState('weekly');

  useGSAP(() => {
    gsap.fromTo(
      '#ForumBoard',
      {
        opacity: 0,
        scale: 0.8,
      },
      {
        opacity: 1,
        scale: 1,
        duration: 0.5,
        delay: 1.6,
        ease: 'power2.inOut',
      }
    );
  });

  return (
    <Container>
      <SDiv
        id="ForumBoard"
        width="40vw"
        height="85vh"
        innerHeight="96%"
        //  backgroundColor={theme.color.sub_dark}
        //  shadowColor={theme.color.sub_dark_shadow}
        backgroundColor={theme.color.sub4}
        shadowColor={theme.color.sub_dark_shadow}
        outline="2.5px"
        boxShadowOffset="15px"
        style={{ overflow: 'hidden', minWidth: '400px' }}
      >
        <BoardMenu>
          <SDiv
            id="ForumBoardWeeklyButton"
            width="48%"
            height="80%"
            innerHeight="85%"
            backgroundColor={currentBoard === 'weekly' ? theme.color.sub3 : theme.color.sub_dark}
            shadowColor={
              currentBoard === 'weekly' ? theme.color.sub3_shadow : theme.color.sub5_dark_shadow
            }
            textColor={theme.color.black}
            textSize="clamp(20px, 1.5vw, 30px)"
            outline="2.5px"
            // boxShadowOffset="8px"
            onClick={() => setCurrentBoard('weekly')}
            scale="10px"
          >
            <BoardMenuButtonText>이번 주 토론</BoardMenuButtonText>
          </SDiv>
          <SDiv
            id="ForumBoardHistoryButton"
            width="48%"
            height="80%"
            innerHeight="85%"
            backgroundColor={currentBoard === 'history' ? theme.color.sub3 : theme.color.sub_dark}
            shadowColor={
              currentBoard === 'history' ? theme.color.sub3_shadow : theme.color.sub5_dark_shadow
            }
            textColor={theme.color.black}
            textSize="clamp(20px, 1.5vw, 30px)"
            outline="2.5px"
            // boxShadowOffset="8px"
            onClick={() => {
              setCurrentBoard('history');
              queryClient.invalidateQueries({ queryKey: ['debateDataHistory'] });
            }}
            scale="10px"
          >
            <BoardMenuButtonText>과거 토론 내역</BoardMenuButtonText>
          </SDiv>
        </BoardMenu>
        <BoardContent currentBoard={currentBoard}>
          {currentBoard === 'weekly' && <BoardCurrent />}
          {currentBoard === 'history' && <BoardHistory />}
        </BoardContent>
        {currentBoard === 'weekly' && (
          <ButtonDiv>
            <ForumEntranceButton id="WeeklyForumButtonDiv">
              <SDiv
                id="WeeklyForumButton"
                width="90%"
                height="80%"
                innerHeight="85%"
                backgroundColor={theme.color.sub3}
                shadowColor={theme.color.sub3_shadow}
                textColor={theme.color.black}
                textSize="clamp(20px, 1.5vw, 30px)"
                outline="2.5px"
                boxShadowOffset="1px"
                onClick={() => navigate('/forum/weekly')}
                scale="10px"
                // hoverAnimationOn={true}
                // hoverOnAnimation={hoverOnAnimation}
                // hoverOffAnimation={hoverOffAnimation}
              >
                토론장 입장하기
              </SDiv>
            </ForumEntranceButton>
          </ButtonDiv>
        )}
      </SDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  top: 2%;
  left: 0;
  justify-content: center;
  align-items: center;
  z-index: 2;
`;

const BoardMenu = styled.div`
  width: 90%;
  height: 15%;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 1%;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const BoardMenuButtonText = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
`;

const BoardContent = styled.div`
  width: 90%;
  height: ${(props) => (props.currentBoard === 'weekly' ? '64%' : '80%')};
  /* flex-grow: 0.8; */
  background-color: ${(props) => props.theme.color.sub5};
  flex-direction: column;
  /* justify-content: space-between; */
  align-items: center;
  overflow: hidden;
  border-radius: 20px;
  border: 2px solid ${(props) => props.theme.color.black};
  /* margin-top: 2.5%; */
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;
const HistoryTopicDiv = styled.div`
  width: 100%;
  height: 15%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub4};
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const HistoryTopicTitle = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
`;

const HistoryTopicContent = styled.div`
  width: 100%;
  height: 70%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 3vw, 30px);
  font-family: 'CookieRun-Bold';
  text-align: center;
  word-break: keep-all;
  padding: 0 3vh;
  background-color: ${(props) => props.theme.color.sub5};
`;

const MoneyLineDiv = styled.div`
  width: 100%;
  height: 20%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const MoneyLineTitle = styled.div`
  width: 100%;
  height: 30%;
  justify-content: center;
  align-items: center;
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const MoneyLineContent = styled.div`
  width: 100%;
  height: 70%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const MoneyLine = styled.div`
  width: 100%;
  height: 50%;
  /* position: relative; */
  justify-content: center;
  align-items: center;
  padding: 0 0.5vh;
  background-color: ${(props) => props.theme.color.base5};
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const MoneyLineAgree = styled.div`
  width: ${(props) => props.width || '100%'};
  height: 80%;
  /* position: absolute;
    top: 0;
    left: 0; */
  background-color: ${(props) => props.theme.color.money_red};
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const MoneyLineDisagree = styled.div`
  width: ${(props) => props.width || '100%'};
  height: 80%;
  /* position: absolute;
    top: 0;
    right: 0; */
  justify-content: end;
  background-color: ${(props) => props.theme.color.money_blue};
  border: 1px solid ${(props) => props.theme.color.base5};
`;

const ButtonDiv = styled.div`
  width: 100%;
  height: 15%;
  justify-content: center;
  align-items: center;
  margin-top: 1vh;
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const ForumEntranceButton = styled.div`
  width: 100%;
  max-width: 1000px;
  height: 100%;
  align-items: center;
  justify-content: center;
  /* transform: translateX(-50%); */
  /* transform-origin: bottom center; */
  /* border: 1px solid black; */
`;

const HistoryListDiv = styled.div`
  width: 100%;
  height: 58%;
  border-radius: 0 0 20px 20px;
`;
const HistoryList = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  overflow: scroll;
  font-size: clamp(10px, 1vw, 15px);
  border-top: 1px solid ${(props) => props.theme.color.sub3};
`;

const HistoryTitle = styled.div`
  width: 100%;
  min-height: 7vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub4};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
  position: sticky;
  top: 0;
`;

const HistoryRound = styled.div`
  width: 12%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;
const HistoryTopic = styled.div`
  width: 53%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryMoneyLine = styled.div`
  width: 22%;
  height: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border-left: 1px solid ${(props) => props.theme.color.base5};
`;

const HistoryMoneyLineTitle = styled.div`
  width: 100%;
  height: 50%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
`;

const HistoryPercent = styled.div`
  width: 100%;
  height: 50%;
  justify-content: center;
  align-items: center;
  border-top: 1px solid ${(props) => props.theme.color.base5};
`;

const HistoryAgreePercent = styled.div`
  width: 50%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryDisAgreePercent = styled.div`
  width: 50%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryWinner = styled.div`
  width: 13%;
  height: 100%;
  justify-content: center;
  align-items: center;
  border-left: 1px solid ${(props) => props.theme.color.base5};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const HistoryListItem = styled.div`
  width: 100%;
  min-height: 7vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.sub5};
  border-bottom: 1px solid ${(props) => props.theme.color.base4};

  &:hover {
    background-color: ${(props) => props.theme.color.sub4};
    cursor: pointer;
  }
`;
const ItemHistoryRound = styled.div`
  width: 12%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryTopic = styled.div`
  width: 53%;
  height: 80%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  padding: 0 1vw;

  font-size: clamp(10px, 1vw, 15px);
  text-align: center;
  word-break: keep-all;
  overflow: hidden;

  & > span {
    display: -webkit-box;
    -webkit-line-clamp: 2;
    -webkit-box-orient: vertical;
    text-overflow: ellipsis;
    overflow: hidden;
  }
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryAgreePercent = styled.div`
  width: 11%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryDisAgreePercent = styled.div`
  width: 11%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryWinner = styled.div`
  width: 13%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 1vw, 15px);
  color: ${(props) => props.theme.color.white};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemHistoryWinnerText = styled.span`
  height: 50%;
  justify-content: center;
  align-items: center;
  border-radius: 20px;
  padding: 0.5vh 0.5vw;
  background-color: ${(props) =>
    props.current
      ? props.theme.color.base5
      : props.winner
        ? props.theme.color.money_red
        : props.theme.color.money_blue};
`;

export default Board;
