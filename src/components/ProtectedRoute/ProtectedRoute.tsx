import { useEffect, useContext } from 'react';
import { Outlet, useNavigate } from 'react-router-dom';
import { Context } from '../../context/ContextProvider';

const ProtectedRoute = () => {
  const navigate = useNavigate();

  const { isAuthenticated, isLogged } = useContext(Context)
  const desiredRoute = localStorage.getItem("desiredRoute");

  useEffect(() => {

    if (!isAuthenticated) {
      navigate("/login");
    } else if (isLogged && isAuthenticated) {
      navigate(desiredRoute || "/auth/my-profile")
      localStorage.getItem("desiredRoute")
    }

  }, [isAuthenticated, desiredRoute, isLogged])
  
  return (
    <>
      <Outlet />
    </>
  );
};

export default ProtectedRoute