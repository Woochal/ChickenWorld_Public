import React, { useEffect, useState } from 'react';
import OptionBlack from '../../../../assets/images/option_black.png';
import styled from 'styled-components';
import { userDataRecoil } from '../../../../Atom/UserDataAtom';
import { isLoggedInRecoil } from '../../../../Atom/LoginAtom';
import { useRecoilState } from 'recoil';
import Modal from '../../../../components/common/Modal';
import { chickenCommentDeleteAPI } from '@/api/chicken';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { chickenCommentsFilterRecoil, chickenSelectedRecoil } from '../../../../Atom/ChickenAtom';

const CommentOption = (props) => {
  const [showOptions, setShowOptions] = useState(false);
  const [userData, setUserData] = useRecoilState(userDataRecoil);
  const [isLoggedIn, setIsLoggedIn] = useRecoilState(isLoggedInRecoil);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedChicken, setSelectedChicken] = useRecoilState(chickenSelectedRecoil);
  const [selectedFilter] = useRecoilState(chickenCommentsFilterRecoil);
  const queryClient = useQueryClient();

  // 외부 클릭 감지 함수
  useEffect(() => {
    const closeDropdown = (e) => {
      if (showOptions) setShowOptions(false);
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [showOptions]);

  const handleOptionClick = (e) => {
    e.stopPropagation(); // 이벤트 전파 중단 = 이벤트 버블링 중단. 이거 안하면 document에서 이벤트 발생함. 즉 열리자 마자 닫힘.
    setShowOptions(!showOptions);
  };

  // 댓글 삭제 뮤테이션
  const deleteCommentMutation = useMutation({
    mutationFn: (commentId) => chickenCommentDeleteAPI(commentId),
    onSuccess: () => {
      // 댓글 삭제 성공 시 댓글 목록 쿼리를 무효화하여 새로고침
      queryClient.invalidateQueries([
        'chickenComments',
        selectedChicken.chicken_id,
        selectedFilter,
      ]);
      setIsModalOpen(false);
      setShowOptions(false);
    },
    onError: (error) => {
      console.error('댓글 삭제 실패:', error);
      // 에러 처리 로직 추가 (예: 에러 메시지 표시)
    },
  });

  const handleDeleteClick = () => {
    if (!isLoggedIn) {
      setIsModalOpen(true);
      return;
    }

    // 댓글 작성자 확인
    if (props.commentData.userId !== userData.userId) {
      setIsModalOpen(true);
      return;
    }

    // mutate로 전달된 파라미터는 mutationFn의 인자로 전달된다.
    deleteCommentMutation.mutate(props.commentData.id);
  };

  const handleReportClick = () => {
    console.log('신고하기');
  };
  return (
    <OptionWrapper onClick={handleOptionClick}>
      {isModalOpen && (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          children="정말로 삭제하시겠습니까?"
          buttonTextLeft="취소"
          buttonTextRight="삭제"
          leftButtonClick={() => setIsModalOpen(false)}
          buttonTextRightOnClick={handleDeleteClick}
        />
      )}
      <img
        src={OptionBlack}
        style={{ height: '1.5vh', objectFit: 'cover', marginLeft: '10px', cursor: 'pointer' }}
      />
      {showOptions && (
        <OptionsDropdown>
          {/* <OptionItem onClick={handleEditClick}>수정하기</OptionItem> */}
          {props.commentData.userId === userData.userId ? (
            <OptionItem onClick={() => setIsModalOpen(true)}>삭제하기</OptionItem>
          ) : (
            <OptionItem onClick={handleReportClick}>신고하기</OptionItem>
          )}
        </OptionsDropdown>
      )}
    </OptionWrapper>
  );
};

const OptionWrapper = styled.div`
  position: relative;
  /* margin-right: 1vh; */
  /* width: 10%; */
  /* font-size: 1.1rem; */
  cursor: pointer;
  /* border: 1px solid red; */
`;

const OptionsDropdown = styled.ul`
  position: absolute;
  min-width: 120px;
  max-height: 169px;
  right: -10%;
  top: -70%;
  list-style: none;
  background: ${(props) => props.theme.color.white};
  border-radius: 5px;
  /* box-shadow: 1px 1px 3px 0px rgba(0, 0, 0, 0.5); */
  padding: 8px 12px 8px 12px;
  overflow-x: hidden;
  overflow-y: auto;
  border: 1px solid ${(props) => props.theme.color.black};
`;

const OptionItem = styled.li`
  width: 100%;
  height: 30px;
  padding-left: 15px;
  /* border: 1px solid black; */
  border-radius: 2px;
  display: flex;
  align-items: center;
  cursor: pointer;
  &:hover {
    background: ${(props) => props.theme.color.base3};
  }
  ::-webkit-scrollbar-thumb {
    background: ${(props) => props.theme.color.base4}; /* 스크롤바 색상 */
  }
`;

export default CommentOption;
