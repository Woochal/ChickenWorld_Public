import styled from 'styled-components';
import { useRecoilState } from 'recoil';
import { chickenCommentsFilterRecoil } from '../../../../Atom/ChickenAtom';
import { useEffect, useState } from 'react';
import TriangleUp from '../../../../assets/images/triangle.png';
import SDiv from '../../../../components/common/SDiv';
import { useTheme } from 'styled-components';

const CommentFilter = () => {
  const [selectedFilter, setSelectedFilter] = useRecoilState(chickenCommentsFilterRecoil);
  const [showOptions, setShowOptions] = useState(false);
  const theme = useTheme();

  // 외부 클릭 감지
  useEffect(() => {
    const closeDropdown = (e) => {
      if (showOptions) setShowOptions(false);
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [showOptions]);

  const handleOptionClick = (e) => {
    e.stopPropagation();
    setShowOptions(!showOptions);
  };

  const getFilterText = (filter) => {
    return filter === 'popular' ? '인기순' : '최신순';
  };

  return (
    <FilterWrapper onClick={handleOptionClick}>
      {/* <CurrentFilter>
        {getFilterText(selectedFilter)}<span style={{ marginLeft: "5px" }}>▼</span>
      </CurrentFilter> */}
      <SDiv
        width="100px"
        height="100%"
        innerHeight="80%"
        textColor={theme.color.black}
        backgroundColor={theme.color.base3}
        shadowColor={theme.color.base5}
        outline="2.5px"
        boxShadowOffset="5px"
        childrenFlexDirection="row"
        borderRadius="10px"
        hoverAnimation={false}
        onClick={() =>
          selectedFilter === 'popular' ? setSelectedFilter('latest') : setSelectedFilter('popular')
        }
      >
        {getFilterText(selectedFilter)}
        {/* <span style={{ marginLeft: "5px" }}>▼</span> */}
      </SDiv>
      {/* {showOptions && (
        <OptionsDropdown>
          <OptionItem 
            selected={selectedFilter === "popular"}
            onClick={() => setSelectedFilter("popular")}
          >
            인기순
          </OptionItem>
          <OptionItem 
            selected={selectedFilter === "latest"}
            onClick={() => setSelectedFilter("latest")}
          >
            최신순
          </OptionItem>
        </OptionsDropdown>
      )} */}
    </FilterWrapper>
  );
};

const FilterWrapper = styled.div`
  position: relative;
  height: 100%;
  cursor: pointer;
  width: fit-content;
`;

// const CurrentFilter = styled.div`
//   height: 100%;
//   padding: 8px 12px;
//   font-size: ${(props) => props.theme.fontSizesVH.TextM};
//   color: ${(props) => props.theme.color.white};
//   display: flex;
//   align-items: center;
//   background-color: ${(props) => props.theme.color.black};
//   /* border: 2px solid ${(props) => props.theme.color.main}; */
//   border-radius: 10px;
// `;

const CurrentFilter = styled.div`
  width: fit-content;
  /* min-width: 100px; */
  height: 100%;
  padding: 8px 12px;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  color: ${(props) => props.theme.color.main};
  display: flex;
  align-items: center;
  border: 2px solid ${(props) => props.theme.color.main};
  border-radius: 10px;
`;

const OptionsDropdown = styled.ul`
  position: absolute;
  width: 100%;
  right: 0;
  top: 100%;
  list-style: none;
  background: ${(props) => props.theme.color.white};
  border-radius: 5px;
  padding: 8px 8px;
  border: 1px solid ${(props) => props.theme.color.black};
  z-index: 10;
`;

const OptionItem = styled.li`
  width: 100%;
  height: 30px;
  /* padding-left: 15px; */
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  color: ${(props) => (props.selected ? props.theme.color.main : props.theme.color.base5)};
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  &:hover {
    background: ${(props) => props.theme.color.base3};
  }
`;

export default CommentFilter;
