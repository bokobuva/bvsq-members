import { useEffect, useContext } from 'react';
import { Outlet, useNavigate, useLocation } from 'react-router-dom';
import { Context } from '../../context/ContextProvider';
import { Box } from '@chakra-ui/react';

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
    <Box position="relative">
      <Outlet />
    </Box>
  );
};

export default ProtectedRoute