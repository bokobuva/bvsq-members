import { useContext, useEffect, useState } from "react";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Context } from "../../context/ContextProvider";
import CustomInputField from "../../components/Shared/CustomInputField/CustomInputField";
// import { LoginToServerProps } from "../../utils/types";
import { FieldValues, useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import axios from "axios";
import { useLocation, useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Image } from "@chakra-ui/react";
import Logo from "../../static/logo.png";
import { passwordRegex, emailRegex } from "../../utils/regexes";

const LoginPage: React.FC = () => {
  const { handleGetSession } = useContext(Context);
  const navigate = useNavigate();
  const [isInvalidCredentials, setIsInvalidCredentials] = useState<boolean>(false)
  const { pathname } = useLocation()

  const { mutate: handleLogin } = useMutation({
    mutationFn: (loginData: FieldValues) => axios.post("/api/login", loginData),
    
    onSuccess: () => (setIsInvalidCredentials(false), navigate("/auth/my-profile")),

    onError: () => setIsInvalidCredentials(true)
  })
  // const handleLoginToServer = useMutation({
  //   mutationFn: (loginData: FieldValues) =>
  //     axios.post("/api/login", loginData).then((res) => {
  //       console.log("res", res)
  //       if (res.status === 200) {
  //         setIsInvalidCredentials(false)
  //         navigate("/auth/my-profile");
  //       } else if(res.status === 401) {
  //         setIsInvalidCredentials(true)
  //       } else {
  //         console.log("res.status", res.status)
  //       }
  //     }),
  // });

  // const validationSchema = Yup.object({
  //   email: Yup.string().required("E-mail address is required").nullable(),
  //   password: Yup.string().required("Password is required").nullable(),
  // });

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("E-mail is required")
      .min(3, "Name should be at least 3 characters long")
      .matches(emailRegex, "Invalid e-mail format")
      .nullable(),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password should be at least 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(passwordRegex, "Password should consist of at least: one capital letter, one lowercase letter, a number and a special character")
      .nullable(),
  });

  const { register, handleSubmit, formState: { errors } } = useForm<FieldValues>({
    resolver: yupResolver<FieldValues>(validationSchema),
    mode: "onSubmit",
  });

  const onError = () => {
    console.log("wrong");
  };

  useEffect(() => {

    const desireRouteStorage = localStorage.getItem("desiredRoute");
    const desiredRoute = desireRouteStorage || "/auth/my-profile";
    pathname !== "/login" && handleGetSession(() => navigate(desiredRoute), () => null);

  }, [isInvalidCredentials]);

  return (
    <Box
      height="100vh"
      textAlign="center"
      paddingTop="10rem"
      bg="main.darkGrey"
    >
      <Box
        color="main.white"
        display="flex"
        flexDirection="column"
        alignItems="center"
      >
        <Image src={Logo} width={154} alt="Image of the team logo" />
        <Heading>Welcome to Black Vipers Squad!</Heading>
        <Text mt="1.4rem" fontSize="1.2rem">
          Please Sign-in to continue
        </Text>
      </Box>
      <Box
        width="30%"
        margin="0 auto"
        sx={{
          "@media (max-width: 768px)": {
            width: "90%",
          },
        }}
      >
        <form onSubmit={handleSubmit((values) => handleLogin(values), onError)}>
          <Box marginTop="2.5rem">
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              type="text"
              register={() => register("email")}
              errors={errors}
              noMb
            />
            <CustomInputField
              fieldName="password"
              placeHolder="Password"
              type="password"
              register={() => register("password")}
              errors={errors}
              noMb
            />
          </Box>
          {isInvalidCredentials && 
            <Text as="p" color='red' marginBottom="1.1rem">Invalid E-mail or Password!</Text>
          }
          <Button bg="main.armyGreen" type="submit">
            SIGN IN
          </Button>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
