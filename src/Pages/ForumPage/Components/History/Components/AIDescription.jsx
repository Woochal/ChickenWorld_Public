import styled from 'styled-components';

const AIDescription = ({ data }) => {
  return (
    <Container>
      <WinnerDiv>
        <WinnerTitle>최종 결과</WinnerTitle>
        <WinnerText>{data.winner ? '찬성파' : '반대파'} 승리</WinnerText>
      </WinnerDiv>
      <DescriptionDiv>
        <DescriptionTitle>토론 평가</DescriptionTitle>
        <DescriptionContent>
          <AgreeDiv>
            <AgreeTitle>찬성측</AgreeTitle>
            <AgreeText>{data.agreeDescription}</AgreeText>
          </AgreeDiv>
          <DisagreeDiv>
            <DisagreeTitle>반대측</DisagreeTitle>
            <DisagreeText>{data.disagreeDescription}</DisagreeText>
          </DisagreeDiv>
          <ConclusionDiv>
            <ConclusionTitle>결론</ConclusionTitle>
            <ConclusionText>{data.conclusion}</ConclusionText>
          </ConclusionDiv>
        </DescriptionContent>
      </DescriptionDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: auto;
  min-height: 100%;
  flex-direction: column;
  overflow-y: scroll;
`;

const WinnerDiv = styled.div`
  width: 100%;
  min-height: 25%;
  flex-direction: column;
`;

const WinnerTitle = styled.div`
  width: 100%;
  height: 5vh;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const WinnerText = styled.div`
  width: 100%;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const DescriptionDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 75%;
  flex-direction: column;
`;

const DescriptionTitle = styled.div`
  width: 100%;
  min-height: 5vh;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const DescriptionContent = styled.div`
  width: 100%;
  height: auto;
  min-height: 100%;
  flex-direction: column;
`;

const AgreeDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 15vh;
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const AgreeTitle = styled.div`
  width: 20%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-right: 2px solid ${(props) => props.theme.color.black};
`;

const AgreeText = styled.div`
  width: 80%;
  height: 100%;
  font-size: clamp(10px, 1.5vw, 15px);
  padding: 2%;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const DisagreeDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 15vh;
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const DisagreeTitle = styled.div`
  width: 20%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-right: 2px solid ${(props) => props.theme.color.black};
`;

const DisagreeText = styled.div`
  width: 80%;
  height: 100%;
  font-size: clamp(10px, 1.5vw, 15px);
  padding: 2%;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const ConclusionDiv = styled.div`
  width: 100%;
  height: auto;
  min-height: 15vh;
`;

const ConclusionTitle = styled.div`
  width: 20%;
  height: 100%;
  justify-content: center;
  align-items: center;
  font-size: clamp(15px, 1.5vw, 20px);
  background-color: ${(props) => props.theme.color.sub_dark};
  border-right: 2px solid ${(props) => props.theme.color.black};
`;

const ConclusionText = styled.div`
  width: 80%;
  height: 100%;
  font-size: clamp(10px, 1.5vw, 15px);
  padding: 2%;
  /* border: 1px solid ${(props) => props.theme.color.base2}; */
`;

export default AIDescription;
