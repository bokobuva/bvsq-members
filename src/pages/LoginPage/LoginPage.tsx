import { useContext, useEffect } from "react";
import { Box, Button, Heading, Text } from "@chakra-ui/react";
import { Context } from "../../context/ContextProvider";
import CustomInputField from "../../components/Shared/CustomInputField/CustomInputField";
import { LoginToServerProps } from "../../utils/types";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Image } from "@chakra-ui/react";
import Logo from "../../static/logo.png";

const LoginPage: React.FC = () => {
  const { handleGetSession } = useContext(Context);
  const navigate = useNavigate();

  const handleLoginToServer = useMutation({
    mutationFn: (loginData: LoginToServerProps) =>
      axios.post("/api/login", loginData).then((res) => {
        if (res.status === 200) {
          navigate("/auth/my-profile");
        }
      }),
  });

  const validationSchema = Yup.object({
    email: Yup.string().required("E-mail address is required").nullable(),
    password: Yup.string().required("Password is required").nullable(),
  });

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const onError = () => {
    console.log("wrong");
  };

  useEffect(() => {
    const desireRouteStorage = localStorage.getItem("desiredRoute");
    const desiredRoute = desireRouteStorage || "/auth/my-profile";
    handleGetSession(
      () => navigate(desiredRoute),
      () => null
    );
  }, []);

  return (
    <Box
      height="100vh"
      textAlign="center"
      paddingTop="10rem"
      bg={"main.darkGrey"}
    >
      <Box
        color={"main.white"}
        display={"flex"}
        flexDirection={"column"}
        alignItems={"center"}
      >
        <Image src={Logo} width={154} alt="Image of the team logo" />
        <Heading>Welcome to Black Vipers Squad!</Heading>
        <Text mt={"1.4rem"} fontSize={"1.2rem"}>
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
        <form
          onSubmit={handleSubmit(
            (values) => handleLoginToServer.mutate(values),
            onError
          )}
        >
          <Box marginTop="2.5rem">
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              register={() => register("email")}
              errors={errors}
              noMb
            />
            <CustomInputField
              fieldName="newPassword"
              placeHolder="Password"
              register={() => register("password")}
              errors={errors}
              noMb
            />
          </Box>
          <Button bg="main.armyGreen" type="submit">
            SIGN IN
          </Button>
        </form>
      </Box>
    </Box>
  );
};

export default LoginPage;
