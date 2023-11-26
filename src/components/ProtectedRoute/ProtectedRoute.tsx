import { useEffect, useContext } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
// import { useAuth } from '../../hooks/hooks';
import { Context } from '../../context/ContextProvider';

export const ProtectedRoute = () => {
  const navigate = useNavigate();

  const { isAuthenticated } = useContext(Context)

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
    } else {
      navigate("/auth/my-profile")
    }
  }, [])
  
  return (
    <>
      <Outlet />
    </>
  );
};