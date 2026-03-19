import React, { useRef, useState, useEffect } from 'react';
import styled, { css } from 'styled-components';
import search from '../../../../assets/images/search.png';
import gsap from 'gsap';
import { useRecoilState } from 'recoil';
import { chickenFilterRecoil } from '../../../../Atom/ChickenAtom';
import useDebounce from '../../../../hooks/useDebounce';

const Filter = () => {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [chickenFilter, setChickenFilter] = useRecoilState(chickenFilterRecoil);
  const [searchValue, setSearchValue] = useState('');
  const debouncedSearch = useDebounce(searchValue, 300); // searchValue를 의존성 배열에 추가했기 떄문에 searchValue가 변경될 때마다 디바운스 함수가 호출됨.

  // 디바운스값이 변경될 때 마다 필터 업데이트 -> 리액트 쿼리에 필터가 key로 들어가 있어서 치킨 리스트가 업데이트됨.
  useEffect(() => {
    setChickenFilter({ ...chickenFilter, chickenname: debouncedSearch });
  }, [debouncedSearch]);

  const dropdowns = [
    {
      id: 'sort',
      title: '정렬',
      options: [
        '평점 높은 순',
        '평점 낮은 순',
        '가격 높은 순',
        '가격 낮은 순',
        '평가 많은 순',
        '평가 적은 순',
      ],
      currentValue: chickenFilter.sortType,
      onChange: (value) => setChickenFilter({ ...chickenFilter, sortType: value }),
    },
    {
      id: 'type',
      title: '종류',
      options: ['전체', '후라이드', '양념', '간장', '마늘', '시즈닝', '구운치킨', '파닭', '강정'],
      currentValue: chickenFilter.type,
      onChange: (value) => setChickenFilter({ ...chickenFilter, type: value }),
    },
    {
      id: 'brand',
      title: '브랜드',
      options: [
        '전체',
        'BBQ',
        'BHC',
        '교촌치킨',
        '네네치킨',
        '멕시카나',
        '호식이두마리치킨',
        '굽네치킨',
        '지코바치킨',
        '처갓집양념치킨',
        '60계',
      ],
      currentValue: chickenFilter.brand,
      onChange: (value) => setChickenFilter({ ...chickenFilter, brand: value }),
    },
    {
      id: 'spiciness',
      title: '맵기',
      options: ['전체', '1단계 이하', '2단계 이하', '3단계 이하', '4단계 이하', '5단계 이하'],
      currentValue: chickenFilter.spiciness,
      onChange: (value) => setChickenFilter({ ...chickenFilter, spiciness: value }),
    },
    {
      id: 'price',
      title: '가격',
      options: [
        '전체',
        '15,000원 이하',
        '18,000원 이하',
        '20,000원 이하',
        '23,000원 이하',
        '25,000원 이하',
      ],
      currentValue: chickenFilter.price,
      onChange: (value) => setChickenFilter({ ...chickenFilter, price: value }),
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

  const handleReset = () => {
    setChickenFilter({
      sortType: '평점 높은 순',
      chickenname: '',
      type: '전체',
      brand: '전체',
      spiciness: '전체',
      price: '전체',
    });
  };

  useEffect(() => {
    // 시작 애니메이션
    gsap.to('#content', {
      delay: 3.4,
      duration: 0.5,
      opacity: 1,
      right: 0,
      ease: 'power1.inOut',
    });

    // 드롭다운 외부 클릭 감지 함수
    const handleClickOutside = (event) => {
      if (!event.target.closest('.dropdown-container')) {
        setOpenStates((prev) =>
          Object.keys(prev).reduce((acc, key) => ({ ...acc, [key]: false }), {})
        );
      }
    };

    // 컴포넌트가 처음 마운트될 때 마우스 클릭을 감지하는 이벤트 리스너 등록
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <Container id="content">
      {!isFilterOpen ? (
        <FilterButton onClick={() => setIsFilterOpen(!isFilterOpen)}>
          필<br />터
        </FilterButton>
      ) : (
        <ChickenFilterDiv>
          <ChickenFilterContentDiv>
            <FilterTitle>치킨 필터</FilterTitle>
            <SearchDiv>
              검색
              <SearchInputDiv>
                <SearchInput
                  type="text"
                  placeholder="치킨 이름 검색"
                  value={searchValue}
                  onChange={(e) => setSearchValue(e.target.value)}
                />
                {/* <SearchInputButton onClick={filterHandler}>
                            <img src={search} style={{width: "3vh", height: "3vh", objectFit: "cover" }}/>
                        </SearchInputButton> */}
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
            <ButtonContainer>
              <CloseButton onClick={() => setIsFilterOpen(false)}>닫기</CloseButton>
              <ResetButton onClick={handleReset}>초기화</ResetButton>
            </ButtonContainer>
          </ChickenFilterContentDiv>
        </ChickenFilterDiv>
      )}
    </Container>
  );
};

const Container = styled.div`
  width: 28vh;
  height: 80vh;
  position: fixed;
  bottom: 6vh;
  right: -10vh;
  justify-content: end;
  opacity: 0;
  /* border: 1px solid red; */
`;

const FilterButton = styled.div`
  width: 10vh;
  height: 10vh;
  position: fixed;
  bottom: 35vh;
  right: -3vh;
  border-radius: 10px;
  padding-left: 2vh;
  justify-content: start;
  align-items: center;
  color: ${(props) => props.theme.color.white};
  font-size: ${(props) => props.theme.fontSizesVH.TitleS};
  background-color: ${(props) => props.theme.color.black};
  z-index: 2;
  cursor: pointer;

  &:hover {
    animation: filterButtonHover 0.2s ease-in-out forwards;
  }
  &:not(:hover) {
    animation: filterButtonHoverReverse 0.2s ease-in-out forwards;
  }

  @keyframes filterButtonHover {
    0% {
      transform: translateX(0);
    }
    100% {
      transform: translateX(-15px);
    }
  }

  @keyframes filterButtonHoverReverse {
    0% {
      transform: translateX(-15px);
    }
    100% {
      transform: translateX(0);
    }
  }
`;

const ChickenFilterDiv = styled.div`
  width: 80%;
  height: 80vh;
  justify-content: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.black};
  border-top-left-radius: 20px;
  border-bottom-left-radius: 20px;
  z-index: 3;
  /* margin-right: 4vh; */
`;

const ChickenFilterContentDiv = styled.div`
  width: 90%;
  height: 95%;
  flex-direction: column;
  justify-content: start;
  align-items: center;
  margin-top: 5%;
  /* padding-top: 6%; */
  padding-left: 3%;
  padding-right: 3%;
  font-size: ${(props) => props.theme.fontSizesVH.TextL};
  background-color: ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
`;

const FilterTitle = styled.div`
  width: 100%;
  height: 7%;
  justify-content: center;
  align-items: center;
  margin-bottom: 4%;
  color: ${(props) => props.theme.color.white};
  font-size: ${(props) => props.theme.fontSizesVH.TextXL};
  /* border-top: 0.5vh solid ${(props) => props.theme.color.white}; */
  border-bottom: 0.5vh solid ${(props) => props.theme.color.white};
`;

const SearchDiv = styled.div`
  width: 100%;
  height: 12%;
  flex-direction: column;
  justify-content: center;
  margin-top: 5%;
  /* border: 1px solid red; */
`;

const SearchInputDiv = styled.div`
  width: 100%;
  height: 40px;
  align-items: center;
  justify-content: space-between;
  margin-top: 4%;
  /* border: 1px solid red; */
`;

const SearchInput = styled.input`
  /* width: 75%; */
  width: 100%;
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
  cursor: pointer;
  /* border: 1px solid red; */
`;

const SortDiv = styled.div`
  width: 100%;
  height: 12%;
  flex-direction: column;
  color: ${(props) => props.theme.color.white};
  justify-content: space-between;
  margin-top: 5%;
  /* border: 1px solid red; */
`;

const SortButton = styled.div`
  width: 100%;
  height: 50%;
  color: ${(props) => props.theme.color.black};
  /* border: 1px solid red; */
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
  width: 98%;
  height: 7%;
  gap: 10px;
  margin-top: 20%;
`;

const ResetButton = styled.div`
  flex: 1;
  height: 100%;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.white};
  background-color: ${(props) => props.theme.color.base6};
  border-radius: 5px;
  cursor: pointer;
`;

const CloseButton = styled(ResetButton)`
  color: ${(props) => props.theme.color.black};
  background-color: ${(props) => props.theme.color.base4};
`;

export default Filter;
