import { useEffect, useContext } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Context } from '../../context/ContextProvider';

const ProtectedRoute = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation()
  const { handleGetSession } = useContext(Context)

  const handleGetSessionError = () => {
    localStorage.setItem("desiredRoute", pathname)
    navigate("/login")
  }
  

  useEffect(() => {
    handleGetSession(() => null, () => handleGetSessionError())
  }, [])
  
  return (
    <>
      <Outlet />
    </>
  );
};

export default ProtectedRoute