import styled, { useTheme } from 'styled-components';
import LoginBox from './Components/LoginBox';

const Login = () => {
  return (
    <Container>
      <LoginBox />
    </Container>
  );
};

const Container = styled.div`
  height: 100vh;
  justify-content: center;
  align-items: center;
  /* color: ${(props) => props.theme.color.white}; */
  background-color: ${(props) => props.theme.color.sub};
  /* border: 1px solid black; */
`;

export default Login;
