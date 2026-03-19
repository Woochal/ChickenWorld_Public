import styled from 'styled-components';
import ArgumentList from '../../WeeklyForum/Components/arguments/ArgumentList';
import { useQuery } from '@tanstack/react-query';
import { getSelectedArgumentsByDebateIdAPI } from '@/api/forum';
import { useRecoilValue } from 'recoil';
import { selectedDebateIdRecoil } from '../../../../../Atom/ForumAtom';

const DebateLog = () => {
  const selectedDebateId = useRecoilValue(selectedDebateIdRecoil);

  const { data: selectedArgument = [] } = useQuery({
    queryKey: ['selectedArgument', selectedDebateId],
    queryFn: () => getSelectedArgumentsByDebateIdAPI(selectedDebateId),
  });

  return (
    <Container>
      <ArgumentList argumentList={selectedArgument} style={{ border: 'none' }} />
    </Container>
  );
};

const Container = styled.div`
  width: 100%;
  height: 100%;
  overflow-y: scroll;
`;

export default DebateLog;
