import styled from 'styled-components';
import { useEffect, useState } from 'react';
import SDiv from '../../../../../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { debateArgumentFilterRecoil } from '../../../../../../../../Atom/ForumAtom';
import { useRecoilState } from 'recoil';

const ArgumentFilter = ({ options, type }) => {
  const theme = useTheme();

  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [filter, setFilter] = useRecoilState(debateArgumentFilterRecoil);

  const handleOptionClick = () => {
    if (selectedOption === '인기순') {
      setFilter({
        ...filter,
        sort: 'latest',
      });
      setSelectedOption('최신순');
    } else {
      setFilter({
        ...filter,
        sort: 'popular',
      });
      setSelectedOption('인기순');
    }
  };

  return (
    <FilterWrapper onClick={handleOptionClick}>
      <SDiv
        width="100%"
        height="100%"
        innerHeight="80%"
        borderRadius="10px"
        backgroundColor={theme.color.sub5_dark}
        shadowColor={theme.color.sub5_dark_shadow}
        textColor={theme.color.white}
        onClick={handleOptionClick}
        hoverAnimation={false}
      >
        <CurrentFilter>{selectedOption}</CurrentFilter>
      </SDiv>
    </FilterWrapper>
  );
};

const FilterWrapper = styled.div`
  width: 48%;
  min-width: 80px;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: end;
  border-radius: 10px;
  /* background-color: ${(props) => props.theme.color.black_bright}; */
  cursor: pointer;
`;

const CurrentFilter = styled.div`
  width: 100%;
  min-width: 100px;
  height: 100%;
  padding: 8px 12px;
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  color: ${(props) => props.theme.color.black};
  display: flex;
  align-items: center;
  justify-content: center;
  /* background-color: ${(props) => props.theme.color.black_bright}; */
  /* border: 2px solid ${(props) => props.theme.color.black}; */
  border-radius: 10px;
`;

const OptionsDropdown = styled.ul`
  position: absolute;
  width: 100%;
  height: 280%;
  right: 0;
  top: 100%;
  list-style: none;
  background: ${(props) => props.theme.color.white};
  border-radius: 5px;
  padding: 8px;
  overflow: scroll;
  border: 1px solid ${(props) => props.theme.color.black};
  z-index: 10;
`;

const OptionItem = styled.li`
  width: 100%;
  height: 30px;
  padding: 0 10px;
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: ${(props) => (props.selected ? props.theme.color.black : props.theme.color.base5)};
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  cursor: pointer;
  &:hover {
    background: ${(props) => props.theme.color.base3};
  }
`;

// 체크박스 컴포넌트
const Checkbox = styled.div`
  width: 16px;
  height: 16px;
  margin-right: 8px;
  border: 1px solid
    ${(props) => (props.checked ? props.theme.color.black : props.theme.color.base5)};
  border-radius: 2px;
  background-color: ${(props) => (props.checked ? props.theme.color.black : 'transparent')};
  position: relative;

  &::after {
    content: '';
    display: ${(props) => (props.checked ? 'block' : 'none')};
    position: absolute;
    left: 5px;
    top: 2px;
    width: 4px;
    height: 8px;
    border: solid white;
    border-width: 0 2px 2px 0;
    transform: rotate(45deg);
  }
`;

export default ArgumentFilter;
