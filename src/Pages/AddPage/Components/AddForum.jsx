import { useEffect, useState } from 'react';
import styled from 'styled-components';
import { addWeeklyDebateAPI } from '@/api/forum';

const AddForum = () => {
  const [debateData, setDebateData] = useState({
    topic: '',
    round: 0,
    startDate: '',
    endDate: '',
  });

  const addDebate = async () => {
    try {
      const response = await addWeeklyDebateAPI(debateData);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>
      <ChickenFilterDiv>
        <FilterTitle>토론장 토론 추가</FilterTitle>

        <ChickenFilterContentDiv>
          <LeftColumn>
            <SearchDiv>
              <SearchInputDiv>
                토론 주제
                <SearchInput
                  onChange={(e) => setDebateData({ ...debateData, topic: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
            <SearchDiv>
              <SearchInputDiv>
                회차
                <SearchInput
                  type="number"
                  onChange={(e) => setDebateData({ ...debateData, round: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
            <SearchDiv>
              <SearchInputDiv>
                토론 시작일
                <SearchInput
                  type="date"
                  onChange={(e) => setDebateData({ ...debateData, startDate: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
            <SearchDiv>
              <SearchInputDiv>
                토론 종료일
                <SearchInput
                  type="date"
                  onChange={(e) => setDebateData({ ...debateData, endDate: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
          </LeftColumn>
        </ChickenFilterContentDiv>
        <ButtonContainer>
          <AddButton onClick={() => addDebate()}>저장</AddButton>
        </ButtonContainer>
      </ChickenFilterDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100vh;
  background-color: ${(props) => props.theme.color.sub};
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const ChickenFilterDiv = styled.div`
  width: 40%;
  height: 90%;
  justify-content: center;
  flex-direction: column;
  color: ${(props) => props.theme.color.black};
  /* margin-right: 4vh; */
  /* border: 1px solid red; */
`;

const ChickenFilterContentDiv = styled.div`
  width: 100%;
  height: 50%;
  display: flex;
  justify-content: space-between;
  margin-top: 2%;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  /* border: 1px solid red; */
`;

const LeftColumn = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  /* border: 1px solid red; */
`;

const FilterTitle = styled.div`
  width: 100%;
  height: 7%;
  justify-content: start;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  font-size: ${(props) => props.theme.fontSizesVH.TitleL};
  font-weight: 900;
`;

const SearchDiv = styled.div`
  width: 100%;
  height: 12%;
  flex-direction: column;
  justify-content: center;
  margin-top: 2%;
  /* border: 1px solid red; */
`;

const SearchInputDiv = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border: 1px solid red; */
`;

const SearchInput = styled.input`
  width: 60%;
  height: 40px;
  /* font-size: ${(props) => props.theme.fontSizesVH.TitleS}; */
  /* border: 2px solid ${(props) => props.theme.color.black}; */
  border-radius: 5px;
  padding-left: 5px;
  &:focus {
    outline: none;
    border: 2px solid ${(props) => props.theme.color.main};
  }
`;
const ButtonContainer = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: center;
  margin-top: 2%;
  /* border: 1px solid red; */
`;

const ResetButton = styled.div`
  width: 100%;
  height: 100%;
  /* flex: 1; */
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.base6};
  border-radius: 5px;
  cursor: pointer;
`;

const AddButton = styled(ResetButton)`
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.main};
`;

const PreviewImage = styled.img`
  max-width: 200px;
  max-height: 200px;
  margin: 10px 0;
`;

const FileUploadContainer = styled.div`
  width: 60%;
  align-items: center;
  gap: 10px;
`;

const HiddenFileInput = styled.input`
  display: none;
`;

const FileUploadLabel = styled.label`
  padding: 8px 16px;
  background-color: ${(props) => props.theme.color.main};
  color: white;
  border-radius: 5px;
  cursor: pointer;
  font-size: 14px;
  transition: background-color 0.2s;

  &:hover {
    background-color: ${(props) => props.theme.color.base6};
  }
`;

const SelectedFileName = styled.span`
  width: 50%;
  font-size: ${(props) => props.theme.fontSizesVH.Caption};
  color: ${(props) => props.theme.color.black};
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

const PreviewContainer = styled.div`
  position: relative;
  display: inline-block;
  margin: 10px 0;
`;

const RemoveImageButton = styled.button`
  position: absolute;
  top: -10px;
  right: -10px;
  width: 24px;
  height: 24px;
  border-radius: 50%;
  background-color: ${(props) => props.theme.color.base6};
  color: white;
  border: none;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 12px;

  &:hover {
    background-color: ${(props) => props.theme.color.main};
  }
`;

export default AddForum;
