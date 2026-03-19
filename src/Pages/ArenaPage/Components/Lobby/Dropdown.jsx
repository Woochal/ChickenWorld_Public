import styled from 'styled-components';
import { useRecoilState } from 'recoil';
import { useEffect, useState } from 'react';
import TriangleUp from '../../../../assets/images/triangle.png';
import SDiv from '../../../../components/common/SDiv';
import { useTheme } from 'styled-components';
import { useQueryClient } from '@tanstack/react-query';

const Dropdown = ({ options, type, filter, onChange }) => {
  const theme = useTheme();

  const [selectedOption, setSelectedOption] = useState(options[0]);
  const [showOptions, setShowOptions] = useState(false);

  // 외부 클릭 감지
  useEffect(() => {
    const closeDropdown = (e) => {
      if (showOptions) setShowOptions(false);
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [showOptions]);

  const handleDropdownClick = (e) => {
    // e.stopPropagation();
    setShowOptions(!showOptions);
  };

  const handleOptionClick = (option) => {
    setSelectedOption(option);
    if (type === 'year') {
      onChange({
        ...filter,
        year: option,
      });
    } else {
      onChange({
        ...filter,
        type: option,
      });
    }
  };

  return (
    <FilterWrapper onClick={handleDropdownClick}>
      <SDiv
        width="100%"
        height="100%"
        innerHeight="80%"
        borderRadius="10px"
        backgroundColor={theme.color.base3}
        shadowColor={theme.color.base5}
        textColor={theme.color.black}
        onClick={handleDropdownClick}
        hoverAnimation={false}
      >
        <CurrentFilter>
          {selectedOption}
          {/* <span style={{ 
          marginLeft: "5px" , 
          // transform: showOptions ? "rotate(-180deg)" : "rotate(0deg)", 
          // transition: "transform 0.5s ease-in-out" 
          }}>
            <img src={TriangleUp} alt="triangle" style={{
              width: "1.5vh",
              height: "1.5vh",
              transform: "rotate(180deg)", 
            }} />
          </span> */}
        </CurrentFilter>
        {showOptions && (
          <OptionsDropdown>
            {options.map((option, index) => (
              <OptionItem
                key={index}
                selected={option === selectedOption}
                onClick={() => handleOptionClick(option)}
              >
                {option}
              </OptionItem>
            ))}
          </OptionsDropdown>
        )}
      </SDiv>
    </FilterWrapper>
  );
};

const FilterWrapper = styled.div`
  width: 70%;
  min-width: 80px;
  height: 100%;
  position: relative;
  display: flex;
  justify-content: end;
  border-radius: 10px;
  /* background-color: ${(props) => props.theme.color.main_bright}; */
  cursor: pointer;
`;

const CurrentFilter = styled.div`
  width: 100%;
  min-width: 100px;
  height: 100%;
  padding: 8px 12px;
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  display: flex;
  align-items: center;
  justify-content: center;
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
  color: ${(props) => (props.selected ? props.theme.color.main : props.theme.color.base5)};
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
  border: 1px solid ${(props) => (props.checked ? props.theme.color.main : props.theme.color.base5)};
  border-radius: 2px;
  background-color: ${(props) => (props.checked ? props.theme.color.main : 'transparent')};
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

export default Dropdown;
