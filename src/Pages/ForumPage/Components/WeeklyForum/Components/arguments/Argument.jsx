import React, { useEffect, useState } from 'react';
import styled, { useTheme } from 'styled-components';
import DefaultProfile from '../../../../../../assets/images/profile_mid.png';
import formatDate from '../../../../../../utils/formatDate';
import { getKoreanDaysOfWeek } from '../../../../../../utils/dateUtils';
import { degreeColor } from '../../../../../../utils/degreeColor';

const Argument = ({ data }) => {
  const [argumentData, setArgumentData] = useState(data);
  const theme = useTheme();

  useEffect(() => {
    setArgumentData(data);
  }, [data]);

  return (
    <Container side={argumentData?.side}>
      <DebateArgumentDiv side={argumentData?.side}>
        {argumentData?.side ? (
          <DebateArgumentTopDiv>
            <ArgumentOptionDiv style={{ justifyContent: 'start' }}>
              <ArgumentDateDiv style={{ justifyContent: 'start' }}>
                {argumentData?.date ? getKoreanDaysOfWeek(argumentData.date) : ''} /{' '}
                {argumentData?.type}
              </ArgumentDateDiv>
            </ArgumentOptionDiv>
            <UserProfileDiv backgroundColor={degreeColor(argumentData?.degree, theme)}>
              <UserProfileLeftDiv>
                <DebateArgumentUserImg
                  src={argumentData?.profileImg ? argumentData?.profileImg : DefaultProfile}
                />
              </UserProfileLeftDiv>
              <UserProfileRightDiv>
                <UserProfileNicknameDiv>{argumentData?.nickname}</UserProfileNicknameDiv>
                <UserProfileDegreeDiv>{argumentData?.degree}</UserProfileDegreeDiv>
              </UserProfileRightDiv>
            </UserProfileDiv>
          </DebateArgumentTopDiv>
        ) : (
          <DebateArgumentTopDiv>
            <UserProfileDiv backgroundColor={degreeColor(argumentData?.degree, theme)}>
              <UserProfileLeftDiv>
                <DebateArgumentUserImg
                  src={argumentData?.profileImg ? argumentData?.profileImg : DefaultProfile}
                />
              </UserProfileLeftDiv>
              <UserProfileRightDiv>
                <UserProfileNicknameDiv>{argumentData?.nickname}</UserProfileNicknameDiv>
                <UserProfileDegreeDiv>{argumentData?.degree}</UserProfileDegreeDiv>
              </UserProfileRightDiv>
            </UserProfileDiv>
            <ArgumentOptionDiv>
              <ArgumentDateDiv>
                {argumentData?.date ? getKoreanDaysOfWeek(argumentData.date) : ''} /{' '}
                {argumentData?.type}
              </ArgumentDateDiv>
            </ArgumentOptionDiv>
          </DebateArgumentTopDiv>
        )}
        <DebateArgumentContentDiv>
          <DebateArgumentTextDiv>{argumentData?.content}</DebateArgumentTextDiv>
        </DebateArgumentContentDiv>
      </DebateArgumentDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: auto;
  ${(props) => (props.side ? `justify-content: end;` : `justify-content: start;`)};
  /* border: 1px solid red; */
`;

const DebateArgumentDiv = styled.div`
  width: 80%;
  height: auto;
  min-height: 10%;
  flex-direction: column;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  border-radius: 10px;
  margin-top: 3vh;
  ${(props) => (props.side ? `margin-right: 2vh;` : `margin-left: 2vh;`)};
  padding: 10px 15px;
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const DebateArgumentTopDiv = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  /* border-right: 1px solid ${(props) => props.theme.color.base4}; */
  /* border: 1px solid red; */
`;

const UserProfileDiv = styled.div`
  width: 30%;
  max-width: 130px;
  height: 100%;
  align-items: center;
  background-color: ${(props) => props.backgroundColor};
  border-radius: 10px;
  /* border: 1px solid red; */
`;

const UserProfileLeftDiv = styled.div`
  /* width: 30%; */
  height: 100%;
  aspect-ratio: 1;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const DebateArgumentUserImg = styled.img`
  width: 80%;
  /* height: 80%; */
  aspect-ratio: 1;
  align-items: center;
  background-color: ${(props) => props.theme.color.white};
  border: 1px solid black;
  border-radius: 999px;
`;

const UserProfileRightDiv = styled.div`
  width: 70%;
  height: 100%;
  justify-content: center;
  align-items: center;
  flex-direction: column;
  padding-left: 0.3vh;
`;

const UserProfileNicknameDiv = styled.div`
  width: 100%;
  height: 40%;
  font-size: ${(props) => props.theme.fontSizes.TextS};
  color: ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
`;

const UserProfileDegreeDiv = styled.div`
  width: 100%;
  height: 40%;
  align-items: center;
  font-size: clamp(8px, 1vw, 10px);
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const ArgumentOptionDiv = styled.div`
  width: 50%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* border: 1px solid red; */
`;

const DebateArgumentContentDiv = styled.div`
  width: 100%;
  /* height: 100%; */
  min-height: 20px;
  padding: 1vh;
  /* border: 1px solid red; */
`;

const ArgumentDateDiv = styled.div`
  width: 60%;
  height: 100%;
  justify-content: end;
  align-items: center;
  /* padding-right: 2vh; */
  font-size: ${(props) => props.theme.fontSizes.Caption};
  color: ${(props) => props.theme.color.base6};
  /* border: 1px solid red; */
`;

const DebateArgumentTextDiv = styled.div`
  width: 100%;
  height: auto;
  /* min-height: 40%; */
  padding-top: 1vh;
  padding-right: 2vh;
  padding-bottom: 1.5vh;
  font-family: 'SUIT-Regular';
  font-size: ${(props) => props.theme.fontSizes.TextS};
  /* font-size: ${(props) => props.theme.fontSizes.Caption}; */
  /* border: 1px solid red; */
`;

const DebateArgumentBottomDiv = styled.div`
  width: 100%;
  height: 30px;
  /* max-height: 30%; */
  justify-content: space-between;
  align-items: center;
  margin-top: auto;
  /* border: 1px solid red; */
`;

export default Argument;
