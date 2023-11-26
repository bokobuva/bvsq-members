import { useContext } from 'react';
import { Grid } from '@chakra-ui/react';
import { Navigate } from 'react-router-dom';
// import { useAuth } from '../../hooks/hooks';
import { Context } from '../../context/ContextProvider';

const LoginPage: React.FC = () => {
  const { session } = useContext(Context);

  if (session.statusText === "OK") {
    return <Navigate to="/auth/my-profile" replace />;
  }
  return (
    <Grid>
      <h1>This is Login page!</h1>
    </Grid>
  );
};

export default LoginPage;
