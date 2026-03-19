import { Outlet } from 'react-router-dom';
import Navbar from './components/common/Navbar';
import styled from 'styled-components';

const Layout = () => {
  return (
    <Container>
      <Navbar />
      <Content>
        <Outlet />
      </Content>
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  flex-direction: column;
`;

const Content = styled.main`
  /* border: 1px solid black; */
`;

export default Layout;
