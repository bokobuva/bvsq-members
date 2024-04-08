import React, { useContext, useEffect, useState } from "react";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Context } from "../../context/ContextProvider";
import CustomInputField from "../../components/Shared/CustomInputField/CustomInputField";
import { FieldValues, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Image } from "@chakra-ui/react";
import Logo from "../../static/logo.png";
import { LoginToServerProps } from "../../utils/types";


const STYLES = {
  mainWrapper:{
    height: "100dvh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    "& .chakra-form-control":{
      height: "fit-content",
    }
  }
}

const LoginPage: React.FC = () => {
  const { session, handleGetSession } = useContext(Context);
  const navigate = useNavigate();
  const [isInvalidCredentials, setIsInvalidCredentials] = useState<boolean>(false)
  const [formData, setFormData] = useState<LoginToServerProps>({email: "", password: ""})
  const [ID, setID] = useState<number | undefined>()

  const { mutate: handleLogin } = useMutation({
    mutationFn: (loginData: FieldValues) => axios.post("/api/login", loginData),
    onSuccess: (res) => (setIsInvalidCredentials(false), setID(res.data.id)),
    onError: () => setIsInvalidCredentials(true)
  })

  const validationSchema = Yup.object({
    email: Yup.string().required("E-mail address is required").nullable(),
    password: Yup.string().required("Password is required").nullable(),
  });


  const { register, handleSubmit, formState: { errors } } = useForm<FieldValues>({
    values: {
      email: formData.email,
      password: formData.password
    },
    resolver: yupResolver<FieldValues>(validationSchema),
    mode: "onSubmit",
  });

  const handleChange = (event: React.FormEvent<HTMLInputElement>) => {
    setFormData({...formData, [(event.target as HTMLInputElement).name]: (event.target as HTMLInputElement).value  })
  }

  useEffect(() => {

    const desireRouteStorage = localStorage.getItem("desiredRoute");
    const desiredRoute = desireRouteStorage || `/auth/members/${ID}`;
    handleGetSession(() => navigate(desiredRoute), () => null);

  }, [isInvalidCredentials, session, ID]);

  return (
    <Box
      sx={STYLES.mainWrapper}
      bg="main.darkGrey"
    >
      <Box
        color="main.white"
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Image src={Logo} width={154} alt="Image of the team logo" mb="2rem"/>
        <Heading textAlign="center">Welcome to Black Vipers Squad!</Heading>
        <Text marginTop="2rem" fontSize="1.2rem" textAlign="center" >
          Please Sign-in to continue
        </Text>
      </Box>
      <Box
        width="30%"
        margin="0 auto"
        
        sx={{
          paddingBottom: "4rem",
          "@media (max-width: 768px)": {
            width: "90%",
          },
          "@media (min-width: 769px)": {
            paddingBottom: "6rem",
          },
        }}
      >
        <form onSubmit={handleSubmit((values) => handleLogin(values))}>
          <Box marginTop="2.5rem" marginBottom="2rem">
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              type="text"
              register={() => register("email")}
              errors={errors}
              onChange={handleChange}
              value={formData.email}
            />
            <CustomInputField
              fieldName="password"
              placeHolder="Password"
              type="password"
              register={() => register("password")}
              errors={errors}
              onChange={handleChange}
              value={formData.password}
            />
            {isInvalidCredentials && 
              <Text as="p" color='red' textAlign="center">Invalid E-mail or Password!</Text>
            }
          </Box>
          
          <Box as="div" textAlign="center">
            <Button bg="main.armyGreen" type="submit">
              SIGN IN
            </Button>
          </Box>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
