import React, { useEffect, useRef, useState } from 'react';
import styled from 'styled-components';
import { useQuery } from '@tanstack/react-query';
import { getDebateDataCurrentAPI } from '@/api/forum';
import SDiv from '../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { gsap } from 'gsap';
import { useGSAP } from '@gsap/react';
const MoneyLine = () => {
  const theme = useTheme();
  const agreeRef = useRef(null);
  const disagreeRef = useRef(null);
  const [agreePercent, setAgreePercent] = useState(50.0);
  const [disagreePercent, setDisagreePercent] = useState(50.0);

  const { data: debateDataCurrent = {} } = useQuery({
    queryKey: ['debateDataCurrent'],
    queryFn: () => getDebateDataCurrentAPI(),
    // refetchInterval: 10000, // 10초 간격
    // staleTime: 5000, // 5초 동안은 신선한 데이터로 간주
    // // 캐시된 데이터가 있으면 먼저 보여주고 백그라운드에서 업데이트
    // refetchOnMount: "always"
  });

  useGSAP(() => {
    gsap.fromTo(
      '#MoneyLineInsideContainer',
      {
        y: '100vh',
      },
      {
        y: 0,
        duration: 0.5,
        delay: 1.5,
        ease: 'power2.out',
      }
    );
  }, []);

  useEffect(() => {
    // 데이터가 로드되면 애니메이션 시작
    if (
      debateDataCurrent.moneyLineAgreePercent !== undefined &&
      debateDataCurrent.moneyLineDisagreePercent !== undefined
    ) {
      // 초기 상태로 설정 (50%씩)
      gsap.set(agreeRef.current, { width: '50%' });
      gsap.set(disagreeRef.current, { width: '50%' });

      if (
        debateDataCurrent.moneyLineAgreePercent === 0 &&
        debateDataCurrent.moneyLineDisagreePercent === 0
      ) {
        return;
      }

      // 애니메이션 실행 (실제 값으로 전환)
      gsap.to(agreeRef.current, {
        width: `${debateDataCurrent.moneyLineAgreePercent}%`,
        duration: 2.5,
        delay: 2.2,
        ease: 'power2.out',
      });

      gsap.to(disagreeRef.current, {
        width: `${debateDataCurrent.moneyLineDisagreePercent}%`,
        duration: 2.5,
        delay: 2.2,
        ease: 'power2.out',
      });

      gsap.to(
        { value: 50.0 },
        {
          value: parseFloat(debateDataCurrent.moneyLineAgreePercent),
          duration: 1.5,
          delay: 2.2,
          ease: 'power2.out',
          onUpdate: function () {
            setAgreePercent(parseFloat(this.targets()[0].value.toFixed(1)));
          },
        }
      );

      gsap.to(
        { value: 50.0 },
        {
          value: parseFloat(debateDataCurrent.moneyLineDisagreePercent),
          duration: 1.5,
          delay: 2.2,
          ease: 'power2.out',
          onUpdate: function () {
            setDisagreePercent(parseFloat(this.targets()[0].value.toFixed(1)));
          },
        }
      );
    }
  }, [debateDataCurrent.moneyLineAgreePercent, debateDataCurrent.moneyLineDisagreePercent]);

  return (
    <Container id="MoneyLineInsideContainer">
      <MoneyLineTitle></MoneyLineTitle>
      <MoneyLineDiv>
        <MoneyLineDisagree ref={disagreeRef}>
          <MoneyLineText>반대</MoneyLineText>
          <MoneyLinePercent>{disagreePercent.toFixed(1)}%</MoneyLinePercent>
          <MoneyLineCoin>{debateDataCurrent.moneyLineDisagreeCoin} 코인</MoneyLineCoin>
        </MoneyLineDisagree>
        <MoneyLineAgree ref={agreeRef}>
          <MoneyLineText>찬성</MoneyLineText>
          <MoneyLinePercent>{agreePercent.toFixed(1)}%</MoneyLinePercent>
          <MoneyLineCoin>{debateDataCurrent.moneyLineAgreeCoin} 코인</MoneyLineCoin>
        </MoneyLineAgree>
      </MoneyLineDiv>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 10vh;
  position: fixed;
  bottom: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  /* border: 1px solid ${(props) => props.theme.color.black}; */
`;

const MoneyLineTitle = styled.div`
  width: 100%;
  height: 10%;
  /* justify-content: space-between; */
  justify-content: center;
  align-items: center;
  padding: 0 1vw;
  background-color: ${(props) => props.theme.color.sub_dark};
  background-color: #3e3e3e;
  /* color: ${(props) => props.theme.color.white}; */
  border-top: 2px solid ${(props) => props.theme.color.black};
`;

const MoneyLineDiv = styled.div`
  width: 100%;
  height: 90%;
  justify-content: center;
  align-items: center;
`;

const MoneyLineAgree = styled.div`
  width: 50%;
  min-width: 70px;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  padding-left: 1vh;
  background-color: ${(props) => props.theme.color.money_blue};
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-left: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const MoneyLineDisagree = styled.div`
  width: 50%;
  min-width: 70px;
  height: 100%;
  flex-direction: column;
  justify-content: center;
  align-items: end;
  padding-right: 1vh;
  background-color: ${(props) => props.theme.color.money_red};
  border-top: 2px solid ${(props) => props.theme.color.black};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
`;

const MoneyLineText = styled.div`
  font-size: clamp(12px, 1vw, 15px);
`;

const MoneyLinePercent = styled.div`
  font-size: clamp(15px, 1.3vw, 20px);
`;

const MoneyLineCoin = styled.div`
  font-size: clamp(12px, 1vw, 15px);
`;

export default MoneyLine;
