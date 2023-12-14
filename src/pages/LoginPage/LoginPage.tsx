import { useContext, useEffect } from 'react';
import {  Box, Button } from '@chakra-ui/react';
import { Context } from '../../context/ContextProvider';
import CustomInputField from '../../components/Shared/CustomInputField/CustomInputField';
import { LoginToServerProps } from '../../utils/types';
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useMutation } from '@tanstack/react-query';

const LoginPage: React.FC = () => {
  const { handleGetSession } = useContext(Context);
  const navigate = useNavigate()

  const handleLoginToServer = useMutation({
    mutationFn: (loginData: LoginToServerProps) => 
      axios.post("/api/login", loginData)
          .then(res => {
            if(res.data.success) {
              // changeIsLogged(true)
              navigate("/auth/my-profile")
          }})
  })

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("E-mail address is required")
      .nullable(),
    password: Yup.string()
      .required("Password is required")
      .nullable()
  })

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const onError = () => {
    console.log('wrong')
  }

  useEffect(() => {
    const desireRouteStorage = localStorage.getItem("desiredRoute")
    const desiredRoute = desireRouteStorage || "/auth/my-profile"
    handleGetSession(() => navigate(desiredRoute), () => null)
  }, [])

  // if(isLogged) return <Navigate to={desiredRoute} />

  return (
    <Box height="100vh" textAlign="center" paddingTop="10rem">
      <Box>
        <h1>This is Login page!</h1>
      </Box>
      <Box width="30%" margin="0 auto">
        <form onSubmit={handleSubmit((values) => handleLoginToServer.mutate(values), onError)}>
          <Box marginTop="2.5rem">
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              register={() => register("email")}
              errors={errors}
              noMb
            />
            <CustomInputField
              fieldName="password"
              placeHolder="Password"
              register={() => register("password")}
              errors={errors}
              noMb
            />
          </Box>
          <Button bg="main.armyGreen" type="submit">SIGN IN</Button>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
