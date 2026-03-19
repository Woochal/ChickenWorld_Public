import { useEffect, useState } from 'react';
import styled from 'styled-components';
import AddChicken from './Components/AddChicken';
import AddArena from './Components/AddArena';
import AddForum from './Components/AddForum';
const AddPage = () => {
  const [mode, setMode] = useState('chicken');

  return (
    <Container>
      <ModeButtonContainer>
        <ModeButton onClick={() => setMode('chicken')}>치킨</ModeButton>
        <ModeButton onClick={() => setMode('arena')}>투기장</ModeButton>
        <ModeButton onClick={() => setMode('forum')}>토론</ModeButton>
      </ModeButtonContainer>
      {mode === 'chicken' ? <AddChicken /> : mode === 'arena' ? <AddArena /> : <AddForum />}
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  background-color: ${(props) => props.theme.color.sub};
  display: flex;
  justify-content: center;
  align-items: center;
  /* border: 1px solid red; */
`;

const ModeButton = styled.button`
  width: 100px;
  height: 50px;
  background-color: ${(props) => props.theme.color.base};
  border-radius: 10px;
  cursor: pointer;
  border: 1px solid ${(props) => props.theme.color.black};
`;

const ModeButtonContainer = styled.div`
  position: fixed;
  justify-content: center;
  align-items: center;
  top: 10%;
  left: 10%;
`;

export default AddPage;
