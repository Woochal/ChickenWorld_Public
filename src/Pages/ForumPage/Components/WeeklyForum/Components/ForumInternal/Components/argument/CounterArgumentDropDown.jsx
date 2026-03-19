import styled from 'styled-components';
import { useEffect, useState, forwardRef, useImperativeHandle } from 'react';
import { useQuery } from '@tanstack/react-query';
import { getCounterArgumentsAPI } from '@/api/forum';
import gsap from 'gsap';

const CounterArgumentDropDown = forwardRef((props, ref) => {
  const { data: counterArguments = [1, 2, 3, 4, 5] } = useQuery({
    queryKey: ['counterArguments'],
    queryFn: () => getCounterArgumentsAPI(),
  });

  const [showOptions, setShowOptions] = useState(false);
  const [selectedArgument, setSelectedArgument] = useState('반론할 상대 주장 선택');

  // ref를 통해 외부에서 호출할 수 있는 메서드 노출
  useImperativeHandle(ref, () => ({
    reset: () => {
      setSelectedArgument('반론할 상대 주장 선택');
      setShowOptions(false);
    },
  }));

  // 외부 클릭 감지
  useEffect(() => {
    const closeDropdown = (e) => {
      if (showOptions) setShowOptions(false);
    };
    document.addEventListener('click', closeDropdown);
    return () => document.removeEventListener('click', closeDropdown);
  }, [showOptions]);

  const handleListClick = (e) => {
    e.stopPropagation();
    setShowOptions(!showOptions);

    gsap.to('#CounterArgumentSelectionDiv', {
      overflow: 'visible',
      duration: 0.3,
      ease: 'power2.inOut',
    });
  };

  const handleOptionClick = (option) => {
    setSelectedArgument(option);
  };

  return (
    <FilterWrapper onClick={handleListClick}>
      <CurrentFilter isDefault={selectedArgument === '반론할 상대 주장 선택'}>
        {selectedArgument}
      </CurrentFilter>
      {showOptions && (
        <OptionsDropdown>
          {counterArguments.map((counterArgument, index) => (
            <OptionItem
              key={index}
              selected={counterArgument.content === selectedArgument}
              onClick={() => handleOptionClick(counterArgument.content)}
            >
              {counterArgument.content}
            </OptionItem>
          ))}
        </OptionsDropdown>
      )}
    </FilterWrapper>
  );
});

const FilterWrapper = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  cursor: pointer;
`;

const CurrentFilter = styled.div`
  width: 100%;
  /* min-width: 100px; */
  height: 100%;
  padding: 8px 12px;
  font-size: clamp(12px, 1.5vw, 16px);
  font-family: 'CookieRun-Regular';
  color: ${(props) => (props.isDefault ? props.theme.color.base5 : props.theme.color.black)};
  display: flex;
  align-items: center;
  border: 1px solid ${(props) => props.theme.color.base5};
  border-radius: 5px;
`;

const OptionsDropdown = styled.ul`
  position: absolute;
  width: 100%;
  bottom: 110%;
  list-style: none;
  background: ${(props) => props.theme.color.white};
  border-radius: 5px;
  padding: 8px 8px;
  border: 1px solid ${(props) => props.theme.color.base5};
  z-index: 10;
`;

const OptionItem = styled.li`
  width: 100%;
  height: 30px;
  /* padding-left: 15px; */
  border-radius: 2px;
  display: flex;
  align-items: center;
  /* justify-content: center; */
  cursor: pointer;
  color: ${(props) => (props.selected ? props.theme.color.black : props.theme.color.base5)};
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  &:hover {
    background: ${(props) => props.theme.color.base3};
  }
`;

export default CounterArgumentDropDown;
