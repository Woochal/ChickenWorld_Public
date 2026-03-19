import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import gsap from 'gsap';

const SDivLeftTop = ({
  width = '300px',
  height = '100px',
  depth = '50px',
  backgroundColor = 'white',
  topColor,
  leftColor,
  textColor,
  textSize = '1.1rem',
  outline = '2px',
  children,
  onClick,
  style,
  className,
  id,
  childrenFlexDirection = 'column',
  borderRadius = '10px',
}) => {
  const theme = useTheme();
  const [isHovered, setIsHovered] = useState(false);
  const [isPressed, setIsPressed] = useState(false);

  // 계산된 색상 값
  const frontColor = backgroundColor;
  const calculatedTopColor = topColor || adjustColor(backgroundColor, 15);
  const calculatedLeftColor = leftColor || adjustColor(backgroundColor, -15);

  // 색상 밝기 조정 함수
  function adjustColor(color, amount) {
    // 기본 색상일 경우 조정
    if (color === 'white') return amount > 0 ? '#f5f5f5' : '#e0e0e0';
    if (color === 'black') return amount > 0 ? '#333333' : '#111111';

    // HEX 색상 조정
    if (color.startsWith('#')) {
      const hex = color.slice(1);
      const num = parseInt(hex, 16);
      let r = (num >> 16) + amount;
      let g = ((num >> 8) & 0x00ff) + amount;
      let b = (num & 0x0000ff) + amount;

      r = Math.min(Math.max(0, r), 255);
      g = Math.min(Math.max(0, g), 255);
      b = Math.min(Math.max(0, b), 255);

      return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
    }

    return color;
  }

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setIsPressed(false);
  };

  const handleMouseDown = () => {
    if (onClick) {
      setIsPressed(true);
    }
  };

  const handleMouseUp = () => {
    if (onClick && isPressed) {
      setIsPressed(false);
      onClick();
    }
  };

  return (
    <BoxContainer
      id={id || `cube-${Math.random().toString(36).substr(2, 9)}`}
      width={width}
      height={height}
      depth={depth}
      style={style}
      className={className}
      isHovered={isHovered}
      isPressed={isPressed}
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
    >
      <BoxFront
        width={width}
        height={height}
        color={frontColor}
        outline={outline}
        borderRadius={borderRadius}
      >
        <TextContent
          textSize={textSize}
          textColor={textColor}
          childrenFlexDirection={childrenFlexDirection}
        >
          {children}
        </TextContent>
      </BoxFront>

      <BoxTop
        width={width}
        depth={depth}
        color={calculatedTopColor}
        outline={outline}
        borderRadius={borderRadius}
      />

      <BoxLeft
        height={height}
        depth={depth}
        color={calculatedLeftColor}
        outline={outline}
        borderRadius={borderRadius}
      />
    </BoxContainer>
  );
};

const BoxContainer = styled.div`
  position: relative;
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  transform-style: preserve-3d;
  transform: ${(props) =>
    props.isPressed
      ? 'perspective(1000px) rotateX(20deg) rotateY(-15deg) scale(0.98)'
      : props.isHovered
        ? 'perspective(1000px) rotateX(25deg) rotateY(-20deg) scale(1.03)'
        : 'perspective(1000px) rotateX(20deg) rotateY(-15deg)'};
  transition: transform 0.2s ease;
  cursor: ${(props) => (props.onClick ? 'pointer' : 'default')};
`;

const BoxFront = styled.div`
  position: absolute;
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  background-color: ${(props) => props.color};
  border: ${(props) => props.outline} solid ${(props) => props.theme.color.black};
  border-radius: ${(props) => props.borderRadius};
  transform: translateZ(0);
  display: flex;
  justify-content: center;
  align-items: center;
  backface-visibility: hidden;
`;

const BoxTop = styled.div`
  position: absolute;
  width: ${(props) => props.width};
  height: ${(props) => props.depth};
  background-color: ${(props) => props.color};
  border: ${(props) => props.outline} solid ${(props) => props.theme.color.black};
  border-radius: ${(props) => props.borderRadius} ${(props) => props.borderRadius} 0 0;
  transform: rotateX(-90deg);
  transform-origin: top;
  backface-visibility: hidden;
  box-sizing: border-box;
`;

const BoxLeft = styled.div`
  position: absolute;
  width: ${(props) => props.depth};
  height: ${(props) => props.height};
  background-color: ${(props) => props.color};
  border: ${(props) => props.outline} solid ${(props) => props.theme.color.black};
  border-radius: ${(props) => props.borderRadius} 0 0 ${(props) => props.borderRadius};
  transform: rotateY(90deg);
  transform-origin: left;
  backface-visibility: hidden;
  box-sizing: border-box;
`;

const TextContent = styled.div`
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: ${(props) => props.childrenFlexDirection};
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.textSize};
  color: ${(props) => props.textColor || props.theme.color.black};
  padding: 10px;
  box-sizing: border-box;
`;

export default SDivLeftTop;
