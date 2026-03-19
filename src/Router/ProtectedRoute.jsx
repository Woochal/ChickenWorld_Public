import { Navigate } from 'react-router-dom';
import { userDataRecoil } from '../Atom/UserDataAtom';
import { useRecoilValue } from 'recoil';
import { useEffect } from 'react';

const ProtectedRoute = ({ children }) => {
  const userData = useRecoilValue(userDataRecoil);

  useEffect(() => {
    console.log(userData);
  }, [userData]);

  if (!userData.isAdmin) {
    return <Navigate to="/home" replace />;
  }

  return children;
};

export default ProtectedRoute;
