import React, { useState } from 'react';
import styled, { useTheme } from 'styled-components';
import gsap from 'gsap';

const hexToRgba = (hex, alpha) => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const SDiv = ({
  width = '100%',
  height = '60px',
  backgroundColor = 'white',
  shadowColor,
  textColor,
  textSize = '1.1rem',
  outline = '2.5px',
  innerHeight,
  boxShadowOffset = '5px',
  children,
  onClick,
  style,
  className,
  id,
  childrenFlexDirection = 'column',
  borderRadius = '20px',
  hoverAnimation = true,
  overflow = 'hidden',
  scale = `5px`,
}) => {
  const theme = useTheme();

  const shadowId = id || `sdiv-${Math.random().toString(36).substr(2, 9)}`;
  const textId = `sdivIn-${Math.random().toString(36).substr(2, 9)}`;

  const calculatedInnerHeight = innerHeight || `calc(${height} * 0.9)`;

  const [isPressed, setIsPressed] = useState(false);

  const onMouseDownAnimation = (e) => {
    if (onClick !== undefined) {
      setIsPressed(true);
      // e.currentTarget.setPointerCapture(e.pointerId);

      gsap.to(`#${shadowId}`, {
        duration: 0.1,
        height: `calc(${height} - (${scale} * 2))`,
        marginTop: `calc(${scale} * 2)`,
      });

      gsap.to(`#${shadowId + 'inner'}`, {
        duration: 0.1,
        height: `calc(${calculatedInnerHeight} + (${scale} * 2))`,
      });
    }
  };

  const onMouseUpAnimation = (e) => {
    if (onClick !== undefined && isPressed) {
      setIsPressed(false);
      //   // 일반적으로 마우스를 요소 밖으로 움직이면 그 요소는 더 이상 마우스 이벤트를 받지 못한다. 그런데 setPointerCapture를 사용하면 마우스가 요소 밖에 있더라도 해당 요소가 계속해서 마우스 이벤트를 받을 수 있다.
      //   e.currentTarget.releasePointerCapture(e.pointerId);

      gsap.to(`#${shadowId}`, {
        duration: 0.1,
        height: height,
        marginTop: `0px`,
        onComplete: () => {
          onClick();
        },
      });
      gsap.to(`#${shadowId + 'inner'}`, {
        duration: 0.1,
        height: calculatedInnerHeight,
      });
    }
  };

  const onMouseLeaveAnimation = (e) => {
    if (onClick !== undefined) {
      gsap.to(`#${shadowId}`, {
        duration: 0.1,
        height: height,
        marginTop: `0px`,
      });
    }
  };

  const hoverOnAnimation = (e) => {
    if (onClick !== undefined) {
      gsap.to(`#${shadowId}`, {
        duration: 0.3,
        scale: 1.05,
        // backgroundColor: shadowColor,
        // marginLeft: "10px",
        // fontSize: "1.5em",
      });
    }
  };

  const hoverOffAnimation = (e) => {
    if (onClick !== undefined) {
      gsap.to(`#${shadowId}`, {
        duration: 0.2,
        scale: 1,
        // backgroundColor: backgroundColor,
        // marginLeft: "0px",
        // fontSize: textSize,
      });
    }
  };

  return (
    <DivShadow
      width={width}
      height={height}
      shadowColor={shadowColor}
      outline={outline}
      boxShadowOffset={boxShadowOffset}
      onPointerDown={onMouseDownAnimation}
      onPointerUp={onMouseUpAnimation}
      onPointerLeave={onMouseLeaveAnimation}
      pointer={onClick !== undefined}
      style={style}
      id={shadowId}
      borderRadius={borderRadius}
    >
      <InnerDiv
        height={calculatedInnerHeight}
        backgroundColor={backgroundColor}
        textColor={textColor}
        outline={outline}
        // onPointerEnter={ hoverAnimation ? hoverOnAnimation : null}
        // onPointerLeave={ hoverAnimation ? hoverOffAnimation : null}
        borderRadius={borderRadius}
        overflow={overflow}
        id={shadowId + 'inner'}
      >
        <TextDiv id={textId} textSize={textSize} childrenFlexDirection={childrenFlexDirection}>
          {children}
        </TextDiv>
      </InnerDiv>
    </DivShadow>
  );
};

const DivShadow = styled.div`
  width: ${(props) => props.width};
  height: ${(props) => props.height};
  background-color: ${(props) => props.shadowColor || props.theme.color.base5};
  align-items: center;
  flex-direction: column;
  border-radius: ${(props) => props.borderRadius};
  box-sizing: content-box;
  outline: ${(props) => props.outline} solid ${(props) => props.theme.color.black};
  box-shadow: 0px ${(props) => props.boxShadowOffset} 0px 0 rgba(0, 0, 0, 0.4);

  /* Glassmorphism 효과 */
  backdrop-filter: blur(8px);
  background-color: ${(props) => {
    // HEX 색상인 경우 RGB로 변환

    if (props.shadowColor && props.shadowColor.startsWith('#')) {
      return hexToRgba(props.shadowColor, 0.2);
    }

    // 기본값 반환
    return 'rgba(255, 255, 255, 0.2)';
  }};
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);

  cursor: ${(props) => (props.pointer ? 'pointer' : 'default')};
`;

const InnerDiv = styled.div`
  width: 100%;
  height: ${(props) => props.height};
  max-height: '99%';
  color: ${(props) => props.textColor || props.theme.color.black};
  justify-content: center;
  align-items: center;
  flex-direction: column;
  border-radius: ${(props) => props.borderRadius};
  box-sizing: content-box;
  outline: ${(props) => props.outline} solid ${(props) => props.theme.color.black};
  overflow: ${(props) => props.overflow};

  /* Glassmorphism 효과 */
  backdrop-filter: blur(8px);
  background-color: ${(props) => {
    // HEX 색상인 경우 RGB로 변환
    if (props.backgroundColor && props.backgroundColor.startsWith('#')) {
      return hexToRgba(props.backgroundColor, 0.2);
    }

    // 기본값 반환
    return 'rgba(255, 255, 255, 0.2)';
  }};
  box-shadow: 0 4px 30px rgba(0, 0, 0, 0.1);
`;

const TextDiv = styled.div`
  width: 100%;
  height: 100%;
  flex-direction: ${(props) => props.childrenFlexDirection};
  justify-content: center;
  align-items: center;
  font-size: ${(props) => props.textSize};
`;

export default SDiv;
