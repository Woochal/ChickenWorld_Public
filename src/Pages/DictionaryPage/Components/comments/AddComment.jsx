import React, { useState, useRef, useEffect } from 'react';
import styled from 'styled-components';
import {
  chickenCommentsFilterRecoil,
  chickenCommentsSelectedRecoil,
  chickenSelectedRecoil,
} from '../../../../Atom/ChickenAtom';
import { useRecoilState } from 'recoil';
import { addChickenCommentAPI, getChickenCommentsAPI } from '@/api/chicken';
import { isLoggedInRecoil } from '../../../../Atom/LoginAtom';
import Modal from '../../../../components/common/Modal';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { gsap } from 'gsap';

const MAX_LENGTH = 500;

const AddComment = () => {
  const [comment, setComment] = useState('');
  const [selectedChicken] = useRecoilState(chickenSelectedRecoil);
  const [selectedFilter] = useRecoilState(chickenCommentsFilterRecoil);
  const [isLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const queryClient = useQueryClient();
  const [isFocused, setIsFocused] = useState(false);
  const bottomDivRef = useRef(null);
  const inputRef = useRef(null);

  const addCommentMutation = useMutation({
    mutationFn: () =>
      addChickenCommentAPI({
        chickenId: selectedChicken.chicken_id,
        content: comment,
      }),

    onSuccess: () => {
      // 댓글 목록 쿼리 무효화 (새로운 데이터 fetch)
      queryClient.invalidateQueries([
        'chickenComments',
        selectedChicken.chicken_id,
        selectedFilter,
      ]);
      setComment('');
    },

    onError: (error) => {
      console.error('댓글 추가 실패:', error);
      // 에러 처리 (예: 토스트 메시지 표시)
    },
  });

  const handleAddComment = () => {
    // 로그인 체크
    if (!isLoggedIn) {
      setIsModalOpen(true);
      return;
    }
    // 댓글 내용 체크
    if (!comment.trim()) {
      // 빈 댓글 처리
      return;
    }
    addCommentMutation.mutate();
    setIsFocused(false);
  };

  const handleBlur = (e) => {
    // 클릭된 요소가 등록 버튼인 경우 blur 처리하지 않음
    if (e.relatedTarget?.closest('.register-button')) {
      return;
    }
    setIsFocused(false);
  };

  useEffect(() => {
    if (bottomDivRef.current) {
      gsap.to(bottomDivRef.current, {
        duration: 0.3,
        opacity: isFocused ? 1 : 0,
        height: isFocused ? 'auto' : 0,
        ease: 'power2.inOut',
      });

      gsap.to(inputRef.current, {
        duration: 0.3,
        height: isFocused ? '90px' : '30px',
        ease: 'power2.inOut',
      });
    }
  }, [isFocused]);

  return (
    <ChickenCommentAddDetailDiv>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="신분증이 필요한 서비스입니다!"
        />
      )}
      <ChickenCommentAddDetailInputDiv
        ref={inputRef}
        placeholder="코멘트를 남겨보세요!"
        onChange={(e) => {
          // 500자 이상 입력 불가
          if (e.target.value.length > MAX_LENGTH) {
            setComment(e.target.value.slice(0, MAX_LENGTH));
            return;
          }
          setComment(e.target.value);
        }}
        value={comment}
        disabled={addCommentMutation.isLoading}
        onFocus={() => setIsFocused(true)}
        onBlur={handleBlur}
        maxLength={MAX_LENGTH}
      />
      <ChickenCommentAddDetailBottomDiv ref={bottomDivRef}>
        <ChickenCommentAddDetailLengthDiv>
          {comment.length} / {MAX_LENGTH}
        </ChickenCommentAddDetailLengthDiv>
        <ChickenCommentAllDetailButtonDiv
          className="register-button"
          onClick={handleAddComment}
          disabled={addCommentMutation.isLoading}
          tabIndex={0} // 포커스 가능하도록 설정
        >
          {addCommentMutation.isLoading ? '등록 중...' : '등록'}
        </ChickenCommentAllDetailButtonDiv>
      </ChickenCommentAddDetailBottomDiv>
    </ChickenCommentAddDetailDiv>
  );
};

export default AddComment;

const ChickenCommentAddDetailDiv = styled.div`
  width: 115%;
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
  border-bottom: 1px solid ${(props) => props.theme.color.base4};
  /* border: 1px solid red; */
`;

const ChickenCommentAddDetailInputDiv = styled.textarea`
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

const ChickenCommentAddDetailLengthDiv = styled.div`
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

const ChickenCommentAddDetailBottomDiv = styled.div`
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

const ChickenCommentAllDetailButtonDiv = styled.div`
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
