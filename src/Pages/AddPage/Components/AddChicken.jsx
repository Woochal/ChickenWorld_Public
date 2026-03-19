import { useEffect, useState } from 'react';
import styled, { css } from 'styled-components';
import { addChickenAPI } from '@/api/chicken';

const AddChicken = () => {
  const [chickenData, setChickenData] = useState({
    chickenname: '',
    type: '선택',
    brand: '선택',
    batter: '선택',
    toping: '',
    origin: '선택',
    kcal: 0,
    fat: 0,
    protein: 0,
    sodium: 0,
    sugar: 0,
    gramsB: 0,
    gramsA: 0,
    gramsE: 0,
    spiciness: 0,
    price: 0,
  });

  console.log(chickenData);

  const [imageFile, setImageFile] = useState(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImageFile(file);
    }
  };

  const dropdowns = [
    {
      id: 'type',
      title: '종류',
      options: ['후라이드', '양념', '간장', '마늘', '시즈닝', '구운치킨', '파닭', '강정'],
      currentValue: chickenData.type,
      onChange: (value) => setChickenData({ ...chickenData, type: value }),
    },
    {
      id: 'brand',
      title: '브랜드',
      options: [
        'BBQ',
        'BHC',
        '교촌치킨',
        '네네치킨',
        '페리카나',
        '멕시카나',
        '호식이',
        '굽네치킨',
        '또래오래',
        '처갓집양념치킨',
        '쌀통닭',
      ],
      currentValue: chickenData.brand,
      onChange: (value) => setChickenData({ ...chickenData, brand: value }),
    },
    {
      id: 'batter',
      title: '튀김옷',
      options: ['크리스피', '민무늬(물반죽)', '엠보(건파우더)', '없음'],
      currentValue: chickenData.batter,
      onChange: (value) => setChickenData({ ...chickenData, batter: value }),
    },
    {
      id: 'origin',
      title: '원산지',
      options: ['국산/냉장', '국산/냉동', '수입/냉장', '수입/냉동'],
      currentValue: chickenData.origin,
      onChange: (value) => setChickenData({ ...chickenData, origin: value }),
    },
    {
      id: 'spiciness',
      title: '맵기',
      options: [1, 2, 3, 4, 5],
      currentValue: chickenData.spiciness,
      onChange: (value) => setChickenData({ ...chickenData, spiciness: value }),
    },
  ];

  const [openStates, setOpenStates] = useState(
    dropdowns.reduce((acc, dropdown) => ({ ...acc, [dropdown.id]: false }), {})
  );

  const toggleDropdown = (id) => {
    setOpenStates((prev) => ({
      ...Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: false }), {}),
      [id]: !prev[id],
    }));
  };

  const inputFields = [
    { id: 'toping', label: '토핑', type: 'text' },
    { id: 'kcal', label: '칼로리', type: 'number' },
    { id: 'fat', label: '지방', type: 'number' },
    { id: 'protein', label: '단백질', type: 'number' },
    { id: 'sodium', label: '나트륨', type: 'number' },
    { id: 'sugar', label: '당', type: 'number' },
    { id: 'gramsb', label: '조리 전 중량', type: 'number' },
    { id: 'gramsa', label: '조리 후 중량', type: 'number' },
    { id: 'gramse', label: '가식부 중량', type: 'number' },
  ];

  const addChicken = async () => {
    try {
      const formData = new FormData();

      // 이미지 파일 추가
      if (imageFile) {
        formData.append('image', imageFile);
      }

      // chickenData를 Blob으로 변환하여 추가
      const chickenDataBlob = new Blob([JSON.stringify(chickenData)], {
        type: 'application/json',
      });
      formData.append('chickenData', chickenDataBlob);

      // FormData 내용 확인 (디버깅용)
      for (const pair of formData.entries()) {
        console.log(pair[0] + ': ' + pair[1]);
      }

      const response = await addChickenAPI(formData);
      console.log(response);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <Container>
      <ChickenFilterDiv>
        <FilterTitle>치킨 추가</FilterTitle>

        <ChickenFilterContentDiv>
          <LeftColumn>
            <SearchDiv>
              <SearchInputDiv>
                치킨 이름
                <SearchInput
                  onChange={(e) => setChickenData({ ...chickenData, chickenname: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
            <SearchDiv>
              <SearchInputDiv>
                가격
                <SearchInput
                  type="number"
                  onChange={(e) => setChickenData({ ...chickenData, price: e.target.value })}
                />
              </SearchInputDiv>
            </SearchDiv>
            <SearchDiv>
              <SearchInputDiv>
                치킨 이미지
                <FileUploadContainer>
                  <HiddenFileInput
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    id="file-upload"
                  />
                  <FileUploadLabel htmlFor="file-upload">
                    {imageFile ? '파일 변경' : '파일 선택'}
                  </FileUploadLabel>
                  {imageFile && <SelectedFileName>{imageFile.name}</SelectedFileName>}
                </FileUploadContainer>
              </SearchInputDiv>
            </SearchDiv>
            {dropdowns.map((dropdown) => (
              <SortDiv key={dropdown.id}>
                {dropdown.title}
                <SortButton>
                  <SortDropdownContainer className="dropdown-container">
                    <SortDropdownHeader onClick={() => toggleDropdown(dropdown.id)}>
                      {dropdown.currentValue}
                    </SortDropdownHeader>
                    {openStates[dropdown.id] && (
                      <SortDropdownListContainer>
                        <SortDropdownList
                          isUpward={dropdown.id === 'price' || dropdown.id === 'spiciness'}
                        >
                          {dropdown.options.map((option) => (
                            <SortListItem
                              key={option}
                              onClick={() => {
                                dropdown.onChange(option);
                                toggleDropdown(dropdown.id);
                              }}
                              style={
                                dropdown.currentValue === option
                                  ? { backgroundColor: '#7F7F7F', color: '#FFFFFF' }
                                  : {}
                              }
                            >
                              {option}
                            </SortListItem>
                          ))}
                        </SortDropdownList>
                      </SortDropdownListContainer>
                    )}
                  </SortDropdownContainer>
                </SortButton>
              </SortDiv>
            ))}
          </LeftColumn>

          <RightColumn>
            {inputFields.map((field) => (
              <SearchDiv key={field.id}>
                <SearchInputDiv>
                  {field.label}
                  <SearchInput
                    type={field.type}
                    onChange={(e) =>
                      setChickenData({
                        ...chickenData,
                        [field.id]:
                          field.type === 'number' ? Number(e.target.value) : e.target.value,
                      })
                    }
                  />
                </SearchInputDiv>
              </SearchDiv>
            ))}
          </RightColumn>
        </ChickenFilterContentDiv>
        <ButtonContainer>
          <AddButton onClick={() => addChicken()}>저장</AddButton>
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
  display: flex;
  justify-content: space-between;
  margin-top: 2%;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  /* border: 1px solid red; */
`;

const LeftColumn = styled.div`
  width: 48%;
  display: flex;
  flex-direction: column;
`;

const RightColumn = styled.div`
  width: 48%;
  display: flex;
  flex-direction: column;
`;

const FilterTitle = styled.div`
  width: 50%;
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

const SearchInputButton = styled.div`
  width: 23%;
  height: 38px;
  align-items: center;
  justify-content: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  background-color: ${(props) => props.theme.color.base6};
  border-radius: 5px;
  /* border: 1px solid red; */
`;

const SortDiv = styled.div`
  width: 100%;
  height: 12%;
  color: ${(props) => props.theme.color.black};
  justify-content: space-between;
  margin-top: 2%;
  /* border: 1px solid red; */
`;

const SortButton = styled.div`
  width: 60%;
  height: 40px;
  color: ${(props) => props.theme.color.black};
  border: 2px solid ${(props) => props.theme.color.black};
  border-radius: 5px;
  user-select: none;
`;

const SortDropdownContainer = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 5px;
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  /* border: 1px solid red; */
`;

const SortDropdownHeader = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: row;
  align-items: center;
  justify-content: center;
  background-color: ${(props) => props.theme.color.base3};
  font-weight: 300;
  border-radius: 5px;
  cursor: pointer;
  /* border: 1px solid red; */
`;

const ArrowImage = styled.img`
  margin-left: 7px;
  transition: transform 0.3s ease-in-out;
  ${({ isRotated }) =>
    isRotated &&
    css`
      transform: rotate(-180deg);
    `}
`;

const SortDropdownListContainer = styled.div`
  position: absolute;
  width: 100%;
  z-index: 1000;
`;

const SortDropdownList = styled.ul`
  width: 98%;
  max-height: 169px;
  padding: 0;
  margin-left: 1%;
  list-style: none;
  background: #fff;
  border-radius: 5px;
  box-shadow: 1px 1px 3px 0px rgba(0, 0, 0, 0.1);
  padding: 8px 12px 8px 6px;
  overflow-x: hidden;
  overflow-y: auto;
  position: absolute;

  // 드롭다운 위치 동적 계산
  ${
    ({ isUpward }) =>
      isUpward
        ? `bottom: 5px;` // 위로 표시
        : `margin-top: 45px;` // 아래로 표시
  }/* 스크롤바 스타일... */
`;

const SortListItem = styled.li`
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

export default AddChicken;
