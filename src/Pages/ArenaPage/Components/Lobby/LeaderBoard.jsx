import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import SDiv from '../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import Dropdown from './Dropdown';
import ChickenImg from '../../../../assets/images/chicken_like_clicked.png';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { useNavigate } from 'react-router-dom';
import { useSetRecoilState, useRecoilValue } from 'recoil';
import { chickenListRecoil, enterArena, gameTypeRecoil } from '../../../../Atom/ArenaAtom';
import { getFilteredHistoryAPI } from '@/api/arena';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { isLoggedInRecoil } from '../../../../Atom/LoginAtom';
import Modal from '../../../../components/common/Modal';

// const chickenTypeOptions = ["후라이드", "양념", "간장", "마늘", "시즈닝", "구운치킨", "파닭", "강정"];
const chickenTypeOptions = ['후라이드', '양념'];
const rankingYearOptions = [2025, 2024, 2023, 2022, 2021];

const LeaderBoard = () => {
  const theme = useTheme();
  const navigate = useNavigate();
  const queryClient = useQueryClient();

  const [chickenFilter, setChickenFilter] = useState({
    type: '후라이드',
    year: 2025,
  });

  const { data: arenaData = [] } = useQuery({
    queryKey: ['arenaData'],
    queryFn: () =>
      getFilteredHistoryAPI({
        year: chickenFilter.year,
        type: chickenFilter.type,
      }),
  });

  useEffect(() => {
    queryClient.invalidateQueries(['arenaData']);
  }, [chickenFilter]);

  const setEnterArena = useSetRecoilState(enterArena);
  const setChickenList = useSetRecoilState(chickenListRecoil);
  const setGameType = useSetRecoilState(gameTypeRecoil);
  const isLoggedIn = useRecoilValue(isLoggedInRecoil);
  const [isModalOpen, setIsModalOpen] = useState(false);

  useGSAP(() => {
    gsap.fromTo(
      '#ArenaLeaderBoard',
      {
        opacity: 0,
        scale: 0.8,
        // y: "-2vh",
      },
      {
        opacity: 1,
        scale: 1,
        // y: 0,
        duration: 0.5,
        delay: 2,
      }
    );
  }, []);

  const enterArenaHandler = () => {
    // gsap.to("#ArenaLeaderBoard", {
    //     opacity: 0,
    //     duration: 0.5,
    // })
    setChickenList(arenaData);
    setEnterArena(true);
    setGameType({
      type: chickenFilter.type,
      year: chickenFilter.year,
    });
    if (isLoggedIn) {
      navigate('/arena/game');
    } else {
      setIsModalOpen(true);
    }
  };

  return (
    <Container>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="신분증이 필요한 서비스입니다!"
        />
      )}
      <SDiv
        id="ArenaLeaderBoard"
        width="40vw"
        height="85vh"
        innerHeight="96%"
        backgroundColor={theme.color.white}
        shadowColor={theme.color.base5}
        outline="2.5px"
        boxShadowOffset="15px"
        style={{ overflow: 'hidden', minWidth: '400px' }}
      >
        <LeaderBoardContent>
          <ChickenRanking>
            <ChickenFilterDiv>
              <RankingYearDiv>
                <Dropdown
                  options={rankingYearOptions}
                  type="year"
                  filter={chickenFilter}
                  onChange={setChickenFilter}
                />
              </RankingYearDiv>
              <RankingTitleDiv>투기장 순위</RankingTitleDiv>
              <ChickenTypeDiv>
                <Dropdown
                  options={chickenTypeOptions}
                  type="type"
                  filter={chickenFilter}
                  onChange={setChickenFilter}
                />
              </ChickenTypeDiv>
            </ChickenFilterDiv>
            <RankingTop3Div>
              <RankingTop3Item style={{ width: '30%', height: '80%' }}>
                <ChickenImageDiv>
                  <ChickenImage src={ChickenImg} />
                </ChickenImageDiv>
                <ChickenBrand>{arenaData[1]?.brand}</ChickenBrand>
                <ChickenName>{arenaData[1]?.chickenname}</ChickenName>
              </RankingTop3Item>
              <RankingTop3Item style={{ width: '40%' }}>
                <ChickenImageDiv>
                  <ChickenImage src={ChickenImg} />
                </ChickenImageDiv>
                <ChickenName>{arenaData[0]?.brand}</ChickenName>
                <ChickenName>{arenaData[0]?.chickenname}</ChickenName>
              </RankingTop3Item>
              <RankingTop3Item style={{ width: '30%', height: '70%' }}>
                <ChickenImageDiv>
                  <ChickenImage src={ChickenImg} />
                </ChickenImageDiv>
                <ChickenName>{arenaData[2]?.brand}</ChickenName>
                <ChickenName>{arenaData[2]?.chickenname}</ChickenName>
              </RankingTop3Item>
            </RankingTop3Div>
            <RankingListDiv>
              <RankingList>
                <RankingTitle>
                  <ChickenRank>등수</ChickenRank>
                  <ChickenTitleName>치킨 이름</ChickenTitleName>
                  <ChickenTitleScore>우승 횟수</ChickenTitleScore>
                </RankingTitle>
                {arenaData.map((chicken, index) => (
                  <RankingListItem key={index}>
                    <ItemLeftRankDiv>{index + 1}</ItemLeftRankDiv>
                    <ItemLeftDiv>
                      <ChickenListBrand>{chicken?.brand}</ChickenListBrand>
                      <ChickenListName>{chicken?.chickenname}</ChickenListName>
                    </ItemLeftDiv>
                    <ItemRightDiv>
                      <ChickenScore>{chicken?.winCount}</ChickenScore>
                    </ItemRightDiv>
                  </RankingListItem>
                ))}
              </RankingList>
            </RankingListDiv>
          </ChickenRanking>
          <ButtonDiv>
            <SDiv
              width="100%"
              height="90%"
              innerHeight="80%"
              backgroundColor={theme.color.main_bright}
              shadowColor={theme.color.main_dark}
              textColor={theme.color.white}
              textSize="3vh"
              outline="2.5px"
              boxShadowOffset="8px"
              borderRadius="15px"
              onClick={() => enterArenaHandler()}
              hoverAnimation={false}
            >
              입장하기
            </SDiv>
          </ButtonDiv>
        </LeaderBoardContent>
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

const LeaderBoardContent = styled.div`
  width: 90%;
  height: 92.5%;
  /* background-color: ${(props) => props.theme.color.base5}; */
  flex-direction: column;
  justify-content: space-between;
  align-items: center;
  border-radius: 20px;
  /* margin-top: 2.5%; */
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const ChickenRanking = styled.div`
  width: 100%;
  height: 89%;
  flex-direction: column;
  justify-content: end;
  align-items: center;
  background-color: ${(props) => props.theme.color.base3};
  background-color: ${(props) => props.theme.color.white};
  position: relative;
  overflow: hidden;
  border-radius: 20px;
  border: 2px solid ${(props) => props.theme.color.black};
`;

const ChickenFilterDiv = styled.div`
  width: 100%;
  height: 12%;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.base4};
`;

const RankingTitleDiv = styled.div`
  width: 100%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const ChickenTypeDiv = styled.div`
  width: 30%;
  height: 8%;
  justify-content: end;
  position: absolute;
  top: 2%;
  right: 2%;
  border-radius: 20px;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const RankingYearDiv = styled.div`
  width: 30%;
  height: 8%;
  position: absolute;
  top: 2%;
  left: 2%;
  border-radius: 20px;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ButtonDiv = styled.div`
  width: 100%;
  height: 10%;
  border-radius: 20px;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.base5}; */
`;

const RankingTop3Div = styled.div`
  width: 100%;
  height: 30%;
  justify-content: center;
  align-items: end;
  /* background-color: ${(props) => props.theme.color.black}; */
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const RankingTop3Item = styled.div`
  width: 33%;
  height: 90%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  margin-bottom: 2%;
  /* margin-bottom: 10px; */
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenImageDiv = styled.div`
  width: 100%;
  height: 60%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;
const ChickenImage = styled.img`
  height: 100%;
  object-fit: cover;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenBrand = styled.div`
  width: 100%;
  height: 15%;
  justify-content: center;
  align-items: center;
  font-size: clamp(10px, 0.9vw, 20px);
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenName = styled.div`
  width: 100%;
  height: 25%;
  justify-content: center;
  align-items: center;
  font-size: clamp(12px, 1.2vw, 20px);
  font-weight: 800;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenScore = styled.div`
  width: 100%;
  height: 20%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const RankingListDiv = styled.div`
  width: 100%;
  height: 58%;
  border-radius: 0 0 20px 20px;
`;
const RankingList = styled.div`
  width: 100%;
  height: auto;
  flex-direction: column;
  overflow: scroll;
`;

const RankingTitle = styled.div`
  width: 100%;
  min-height: 5vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.base4};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
  position: sticky;
  top: 0;
`;

const ChickenRank = styled.div`
  width: 15%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;
const ChickenTitleName = styled.div`
  width: 55%;
  height: 100%;
  /* justify-content: center; */
  align-items: center;
  padding-left: 2%;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenTitleScore = styled.div`
  width: 30%;
  height: 100%;
  justify-content: center;
  align-items: center;
`;
const RankingListItem = styled.div`
  width: 100%;
  min-height: 7vh;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  border: 1px solid ${(props) => props.theme.color.base4};
`;
const ItemLeftRankDiv = styled.div`
  width: 15%;
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ItemLeftDiv = styled.div`
  width: 55%;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const ItemRightDiv = styled.div`
  width: 30%;
  height: 100%;
  justify-content: center;
  align-items: center;
`;

const ChickenListBrand = styled.div`
  width: 100%;
  /* height: 40%; */
  justify-content: start;
  align-items: end;
  padding-left: 4%;
  font-size: ${(props) => props.theme.fontSizesVH.TextSS};
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ChickenListName = styled.div`
  width: 100%;
  /* height: 60%; */
  justify-content: start;
  align-items: center;
  padding-left: 4%;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;
export default LeaderBoard;
