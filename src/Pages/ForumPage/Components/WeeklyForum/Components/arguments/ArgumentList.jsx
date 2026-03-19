import styled from 'styled-components';
import Argument from './Argument';
import { forwardRef, useEffect, useRef, useState } from 'react';
import { useInView } from 'react-intersection-observer';
import LoadingSpinner from '../../../../../../components/common/LoadingSpinner';
import { useTheme } from 'styled-components';

const ArgumentList = forwardRef(
  (
    {
      argumentList,
      argumentCount,
      isLoading,
      fetchNextPage,
      hasNextPage,
      isFetchingNextPage,
      style,
    },
    ref
  ) => {
    const infoAllArgumentRef = useRef(null);
    const theme = useTheme();

    return (
      <Container ref={ref} style={style}>
        <AllArgumentDiv ref={infoAllArgumentRef}>
          <ArgumentArgumentAllContentDiv>
            {argumentCount === 0 ? (
              <ArgumentNoArgumentDiv>주장이 없어요...</ArgumentNoArgumentDiv>
            ) : (
              <>
                {argumentList?.map((argument, key) => (
                  <Argument key={key} data={argument} />
                ))}
              </>
            )}
            <SizedBox height={50} />
          </ArgumentArgumentAllContentDiv>
        </AllArgumentDiv>
      </Container>
    );
  }
);

const Container = styled.div`
  width: 100%;
  height: 100%;
  background-color: none;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  overflow: hidden;
  border-radius: 15px;
  border: 2px solid ${(props) => props.theme.color.black};
  ${(props) => props.style}
`;

const AllArgumentDiv = styled.div`
  width: 100%;
  height: 100%;
  position: relative;
  /* background-color: ${(props) => props.theme.color.base3}; */
  flex-direction: column;
  align-items: center;
`;

const ArgumentArgumentAllContentDiv = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: column;
  align-items: center;
  /* padding: 1% 4%; */
  overflow-y: auto;
  overflow-x: hidden;
  & > * {
    flex-shrink: 0;
  }
  position: relative;
  border-radius: 10px;
  background-color: ${(props) => props.theme.color.base3};
  /* background-color: ${(props) => props.theme.color.sub5}; */
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const LoadingTrigger = styled.div`
  width: 100%;
  height: 50px;
  display: flex;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  /* border: 2px solid ${(props) => props.theme.color.black}; */
`;

const ArgumentNoArgumentDiv = styled.div`
  width: 100%;
  flex-grow: 1;
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.theme.fontSizesVH.TextM};
  color: ${(props) => props.theme.color.base5};
  /* border: 1px solid red; */
`;

const SizedBox = styled.div`
  width: 100%;
  height: ${(props) => props.height}px;
`;

export default ArgumentList;
