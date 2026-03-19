import React, { useState } from 'react';
import styled from 'styled-components';

const HoverInfo = ({ hoveringText, children, width = '12', height = '6' }) => {
  const [isHovering, setIsHovering] = useState(false);

  return (
    <Container onMouseEnter={() => setIsHovering(true)} onMouseLeave={() => setIsHovering(false)}>
      {isHovering && (
        <HoveringDiv width={width} height={height}>
          {hoveringText}
        </HoveringDiv>
      )}

      <HoveringChildrenDiv>{children}</HoveringChildrenDiv>
    </Container>
  );
};

const Container = styled.div`
  position: relative;
  /* top: 0;
  left: 0; */
  /* width: 100%; */
  height: 100%;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const HoveringDiv = styled.div`
  position: absolute;
  top: ${(props) => -props.height / 2}vh;
  left: ${(props) => props.width / 5}vh;
  transform: translate(-50%, -50%);
  width: ${(props) => props.width}vh;
  height: ${(props) => props.height}vh;
  justify-content: center;
  align-items: center;
  color: ${(props) => props.theme.color.black};
  font-size: ${(props) => props.theme.fontSizesVH.TextS};
  background-color: ${(props) => props.theme.color.white};
  border: 1px solid ${(props) => props.theme.color.base5};
  border-radius: 10px;
  padding: 10px;
`;

const HoveringChildrenDiv = styled.div`
  height: 100%;
  width: 100%;
  justify-content: center;
  align-items: center;
  cursor: pointer;
`;

export default HoverInfo;
