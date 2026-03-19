import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import { useRecoilState } from 'recoil';
import { isLoggedInRecoil } from '../../../../../../../../Atom/LoginAtom';
import Modal from '../../../../../../../../components/common/Modal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gsap } from 'gsap';
import { useTheme } from 'styled-components';
import { addDebateArgumentAPI } from '@/api/forum';
import CounterArgumentDropDown from './CounterArgumentDropDown';
import { getKoreanDate, koreanDaysOfWeek } from '../../../../../../../../utils/dateUtils';
import { debateArgumentFilterRecoil } from '../../../../../../../../Atom/ForumAtom';

const MAX_LENGTH = 500;

const AddArgument = ({ userDebateData, todaySide }) => {
  const [argument, setArgument] = useState('');
  const [isLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const [isFocused, setIsFocused] = useState(false);
  const topDivRef = useRef(null);
  const bottomDivRef = useRef(null);
  const inputRef = useRef(null);
  const [isDropdownActive, setIsDropdownActive] = useState(false);
  const containerRef = useRef(null);
  const [filter, setFilter] = useRecoilState(debateArgumentFilterRecoil);
  const koreanDate = getKoreanDate();
  const currentKoreanDay = koreanDaysOfWeek[koreanDate.day];
  const counterDropdownRef = useRef(null);

  const addArgumentMutation = useMutation({
    mutationFn: () => {
      const koreanDate = getKoreanDate();

      return addDebateArgumentAPI({
        date: koreanDate.date,
        content: argument,
      });
    },

    onSuccess: () => {
      // 댓글 목록 쿼리 무효화 (새로운 데이터 fetch)
      queryClient.invalidateQueries(['forumArguments', filter]);
      setArgument('');
    },

    onError: (error) => {
      console.error('댓글 추가 실패:', error);
      // 에러 처리 (예: 토스트 메시지 표시)
    },
  });

  const handleAddArgument = () => {
    // 로그인 체크
    if (!isLoggedIn) {
      setIsModalOpen(true);
      return;
    }
    // 댓글 내용 체크
    if (!argument.trim()) {
      // 빈 댓글 처리
      return;
    }

    // 드롭다운 초기화
    if (counterDropdownRef.current) {
      counterDropdownRef.current.reset();
    }

    addArgumentMutation.mutate();
    setIsFocused(false);

    gsap.to('#CounterArgumentSelectionDiv', {
      overflow: 'hidden',
      duration: 0.3,
      ease: 'power2.inOut',
    });
  };

  useEffect(() => {
    if (bottomDivRef.current) {
      gsap.to(topDivRef.current, {
        duration: 0.3,
        opacity: isFocused ? 1 : 0,
        height: isFocused ? '30px' : 0,
        marginBottom: isFocused ? '1vh' : 0,
        ease: 'power2.inOut',
      });

      gsap.to(bottomDivRef.current, {
        duration: 0.3,
        opacity: isFocused ? 1 : 0,
        height: isFocused ? 'auto' : 0,
        ease: 'power2.inOut',
      });

      gsap.to(inputRef.current, {
        duration: 0.3,
        height: isFocused ? '120px' : '30px',
        ease: 'power2.inOut',
      });
    }
  }, [isFocused]);

  // 외부 클릭 감지
  useEffect(() => {
    // 외부 클릭 감지 함수
    const handleClickOutside = (event) => {
      // containerRef가 존재하고, 클릭된 요소가 containerRef 내부에 없는 경우
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsFocused(false);

        gsap.to('#CounterArgumentSelectionDiv', {
          overflow: 'hidden',
          duration: 0.3,
          ease: 'power2.inOut',
        });
      }
    };

    // 문서에 클릭 이벤트 리스너 추가
    document.addEventListener('mousedown', handleClickOutside);

    // 컴포넌트 unmount 시 이벤트 리스너 제거
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [containerRef]); // containerRef가 변경될 때만 이펙트 실행

  return (
    <DebateArgumentAddDetailDiv ref={containerRef}>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="신분증이 필요한 서비스입니다!"
        />
      )}
      {['월요일', '화요일'].includes(currentKoreanDay) ? (
        <></>
      ) : (
        <CounterArgumentSelectionDiv id="CounterArgumentSelectionDiv" ref={topDivRef}>
          <CounterArgumentDropDown ref={counterDropdownRef} />
        </CounterArgumentSelectionDiv>
      )}
      <DebateArgumentAddDetailInputDiv
        ref={inputRef}
        placeholder="주장을 남겨보세요!"
        onChange={(e) => {
          // 500자 이상 입력 불가
          if (e.target.value.length > MAX_LENGTH) {
            setArgument(e.target.value.slice(0, MAX_LENGTH));
            return;
          }
          setArgument(e.target.value);
        }}
        value={argument}
        disabled={userDebateData?.side === todaySide ? false : true}
        onFocus={() => setIsFocused(true)}
        // onBlur 제거 - 외부 클릭 감지로 대체
        maxLength={MAX_LENGTH}
      />
      <DebateArgumentAddDetailBottomDiv ref={bottomDivRef}>
        <DebateArgumentAddDetailLengthDiv>
          {argument.length} / {MAX_LENGTH}
        </DebateArgumentAddDetailLengthDiv>
        <DebateArgumentAllDetailButtonDiv
          id="AddArgument"
          onClick={handleAddArgument}
          disabled={userDebateData?.side === todaySide ? false : true}
          tabIndex={0}
        >
          {addArgumentMutation.isLoading ? '등록 중...' : '등록'}
        </DebateArgumentAllDetailButtonDiv>
      </DebateArgumentAddDetailBottomDiv>
    </DebateArgumentAddDetailDiv>
  );
};

export default AddArgument;

const DebateArgumentAddDetailDiv = styled.div`
  width: 100%;
  /* height: 8vh; */
  height: auto;
  /* min-height: 60px; */
  align-items: center;
  justify-content: center;
  flex-direction: column;
  padding-top: 2vh;
  padding-bottom: 1vh;
  /* font-size: ${(props) => props.theme.fontSizesVH.TitleS}; */
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.white};
  border-bottom: 2px solid ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
`;

const CounterArgumentSelectionDiv = styled.div`
  width: 90%;
  height: 0;
  opacity: 0;
  display: flex;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  /* border: 1px solid red; */
`;

const CounterArgumentSelectionButton = styled.button`
  width: 100%;
  height: 100%;
  background-color: ${(props) => props.theme.color.white};
  border: 1px solid ${(props) => props.theme.color.black};
  border-radius: 5px;
`;

const DebateArgumentAddDetailInputDiv = styled.textarea`
  width: 90%;
  height: 30px;
  resize: none;
  align-items: center;
  justify-content: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextSS};
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.white};
  margin-bottom: 1vh;
  border: 1px solid ${(props) => props.theme.color.base5};
  border-radius: 5px;
  padding: 1vh;

  &:focus {
    outline: none;
    border: 2px solid ${(props) => props.theme.color.main};
  }
`;

const DebateArgumentAddDetailLengthDiv = styled.div`
  /* width: 10%; */
  height: 100%;
  align-items: center;
  justify-content: center;
  font-size: ${(props) => props.theme.fontSizesVH.Caption};
  color: ${(props) => props.theme.color.base5};
  background-color: ${(props) => props.theme.color.white};
  margin-left: 1vh;
  /* border: 1px solid red; */
`;

const DebateArgumentAddDetailBottomDiv = styled.div`
  width: 90%;
  height: 0; // 초기 높이를 0으로 설정
  opacity: 0; // 초기 투명도를 0으로 설정
  align-items: center;
  justify-content: space-between;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.white};
  overflow: hidden;
  /* border: 1px solid red; */
`;

const DebateArgumentAllDetailButtonDiv = styled.div`
  width: 30%;
  height: 30px;
  align-items: center;
  justify-content: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.main};
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  border-radius: 5px;
  cursor: pointer;
  /* padding: 5px; */
  /* border: 1px solid red; */
`;
