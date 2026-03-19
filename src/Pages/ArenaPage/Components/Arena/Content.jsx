import React from 'react';
import styled from 'styled-components';
import ArenaImg from '../../../../assets/images/arena2.png';
import ChickenCharacterLeftImg from '../../../../assets/images/character_armless.png';
import ChickenCharacterRightImg from '../../../../assets/images/character_armless_right.png';
import ArmImg from '../../../../assets/images/character_arm.png';
import ArmRightImg from '../../../../assets/images/character_arm_right.png';
import WeaponImg from '../../../../assets/images/character_weapon.png';
import { useTheme } from 'styled-components';

const Content = () => {
  const theme = useTheme();

  return (
    <Container>
      <ArenaImage src={ArenaImg} />

      {/* 왼쪽 캐릭터 그룹 */}
      <CharacterContainer id="LeftCharacterContainer" position="left" style={{ zIndex: 10 }}>
        <ChickenCharacterLeft id="ArenaChickenLeft" src={ChickenCharacterLeftImg} />
        <ArmLeft id="ArenaArmLeft" src={ArmImg} />
        <WeaponLeft id="ArenaWeaponLeft" src={WeaponImg} />
      </CharacterContainer>

      {/* 오른쪽 캐릭터 그룹 */}
      <CharacterContainer id="RightCharacterContainer" position="right" style={{ zIndex: 9 }}>
        <ChickenCharacterRight id="ArenaChickenRight" src={ChickenCharacterRightImg} />
        <ArmRight id="ArenaArmRight" src={ArmRightImg} />
        <WeaponRight id="ArenaWeaponRight" src={WeaponImg} />
      </CharacterContainer>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 70%;
  justify-content: center;
  align-items: end;
  background-color: ${(props) => props.theme.color.base5};
  position: relative;
`;

const ArenaImage = styled.img`
  width: 100%;
  height: 100%;
  position: absolute;
  object-fit: cover;
  /* border: 1px solid red; */
`;

const RoundInfo = styled.div`
  position: absolute;
  width: 10%;
  height: 10%;
  top: 10%;
  justify-content: center;
  align-items: center;
  background-color: ${(props) => props.theme.color.black};
  border-radius: 20px;
  /* border: 1px solid red; */
`;

// 캐릭터 컨테이너
const CharacterContainer = styled.div`
  position: absolute;
  bottom: 5%;
  ${(props) => (props.position === 'left' ? 'left: 20%;' : 'right: 20%;')}
  min-width: 130px;
  width: 10%;
  height: 30%;
  display: flex;
  justify-content: center;
  /* border: 1px solid red; */
`;

const ChickenCharacterLeft = styled.img`
  width: 100%;
  position: absolute;
  bottom: 0;
  z-index: 5;
`;

const ChickenCharacterRight = styled.img`
  width: 100%;
  position: absolute;
  bottom: 0;
  /* transform: scaleX(-1); */
  z-index: 5;
`;

const ArmLeft = styled.img`
  width: 35%;
  position: absolute;
  left: 75%;
  bottom: 31%;
  transform-origin: center center;
  z-index: 3;
`;

const ArmRight = styled.img`
  width: 35%;
  position: absolute;
  right: 75%;
  bottom: 36%;
  transform-origin: center center;
  z-index: 3;
`;

const WeaponLeft = styled.img`
  width: 40%;
  position: absolute;
  left: 75%;
  bottom: 50%;
  transform: rotate(50deg);
  transform-origin: bottom left;
  z-index: 4;
`;

const WeaponRight = styled.img`
  width: 40%;
  position: absolute;
  right: 95%;
  bottom: 31%;
  transform: rotate(-45deg) scaleX(-1);
  z-index: 4;
`;

export default Content;
