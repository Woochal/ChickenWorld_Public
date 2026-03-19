import React, { useEffect, useState } from 'react';
import styled from 'styled-components';
import Modal from '../../../components/common/Modal';
import { chickenRequestAPI } from '@/api/chicken';
const ChickenRequest = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [chickenName, setChickenName] = useState('');
  const [brandName, setBrandName] = useState('');
  const [validation, setValidation] = useState(false);

  useEffect(() => {
    if (chickenName.length > 0 && brandName.length > 0) {
      setValidation(true);
    } else {
      setValidation(false);
    }
  }, [chickenName, brandName]);

  return (
    <ChickenEmpty>
      {isModalOpen ? (
        <Modal
          isOpen={isModalOpen}
          setIsOpen={setIsModalOpen}
          height="50vh"
          buttonHeight="15%"
          buttonTextRight="건의하기"
          buttonTextRightOnClick={() => {
            chickenRequestAPI(chickenName, brandName), setIsModalOpen(false);
          }}
          buttonRightValidation={validation}
        >
          <ChickenRequestTitle>찾으시는 치킨이 뭔가요?</ChickenRequestTitle>
          <ChickenRequestText>치킨명</ChickenRequestText>
          <ChickenRequestInput maxLength="20" onChange={(e) => setChickenName(e.target.value)} />
          <ChickenRequestText>브랜드명</ChickenRequestText>
          <ChickenRequestInput
            maxLength="20"
            style={{ marginBottom: '2vh' }}
            onChange={(e) => setBrandName(e.target.value)}
          />
        </Modal>
      ) : (
        ''
      )}
      <ChickenEmptyText>찾는 치킨이 없어요...</ChickenEmptyText>
      <ChickenRequestButton onClick={() => setIsModalOpen(true)}>건의하기</ChickenRequestButton>
    </ChickenEmpty>
  );
};

const ChickenEmpty = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
`;

const ChickenEmptyText = styled.div`
  width: 100%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizes.TitleS};
  color: ${(props) => props.theme.color.white};
  margin-top: 4vh;
`;

const ChickenRequestButton = styled.div`
  /* width: 100%; */
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizes.TextL};
  background-color: ${(props) => props.theme.color.main};
  color: ${(props) => props.theme.color.white};
  border: 2px solid ${(props) => props.theme.color.main};
  border-radius: 10px;
  padding: 10px 20px;
  margin-top: 4vh;
  cursor: pointer;
`;

const ChickenRequestInput = styled.input`
  width: 75%;
  height: 15%;
  background-color: ${(props) => props.theme.color.white};
  margin-top: 1vh;
  /* margin-bottom: 2vh; */
  border: 2px solid ${(props) => props.theme.color.black};
  border-radius: 10px;
  padding: 10px 20px;
  &:focus {
    outline: none;
    border: 2px solid ${(props) => props.theme.color.main};
  }
`;

const ChickenRequestText = styled.div`
  width: 75%;
  display: flex;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  color: ${(props) => props.theme.color.black};
  margin-top: 2vh;
`;

const ChickenRequestTitle = styled.div`
  width: 90%;
  display: flex;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  font-weight: bold;
  margin-top: 2vh;
  margin-bottom: 1vh;
`;

export default ChickenRequest;
