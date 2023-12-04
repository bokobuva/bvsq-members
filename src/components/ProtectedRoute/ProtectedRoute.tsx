import { useEffect, useContext } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Context } from '../../context/ContextProvider';

interface ProtecteRouteProps {
  children: JSX.Element | JSX.Element[]
}


export const ProtectedRoute = ({ children }: ProtecteRouteProps) => {
  const navigate = useNavigate();

  const { isAuthenticated, desiredRoute, isLogged } = useContext(Context)
  const { pathname } = useLocation()

  useEffect(() => {
    if(isLogged) {
      navigate("/auth/my-profile")
    }
    else if (!isAuthenticated) {
      localStorage.setItem("desiredRoute", pathname)
      navigate("/login");
    }

    // navigate("/auth/my-profile")

  }, [isAuthenticated, desiredRoute, isLogged])
  
  return (
    <>
      {children}
      <Outlet />
    </>
  );
};