import styled from 'styled-components';
import ModelCanvas from './Components/ModelCanvas';
import BookContent from './Components/BookContent';
import Filter from './Components/filter/Filter';

const DictionaryPage = () => {
  return (
    <Container>
      <ModelCanvas />
      <BookContent />
      <Filter />
    </Container>
  );
};

const Container = styled.div`
  flex-direction: column;
  justify-content: center;
`;

export default DictionaryPage;
