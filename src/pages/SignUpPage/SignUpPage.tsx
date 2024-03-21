import {  useEffect, useState } from "react";
import { Box, Button, Heading, Text, Spinner } from "@chakra-ui/react";
import CustomInputField from "../../components/Shared/CustomInputField/CustomInputField";
import { SignUpProps } from "../../utils/types";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as Yup from "yup";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useMutation } from "@tanstack/react-query";
import { Image } from "@chakra-ui/react";
import Logo from "../../static/logo.png";
import { useParams } from "react-router-dom";
import { passwordRegex } from "../../utils/regexes";

const LoginPage: React.FC = () => {
  const { token } = useParams()
  const navigate = useNavigate();
  const [isValidToken, setIsValidToken] = useState<boolean>(false)

  // name: Mel Gibson, password: LethalWeapon1!
  // name: Tango & Cash, password: Tango&Cash2
  //mladenaleksic21+test@gmail.com

  // { mutate: uploadImage, error: uploadImageError, isPending: isUploadLoading }

  // const handleRegister = useMutation({
  //   mutationFn: (signupData: SignUpProps) =>
  //     axios.post(`/api/members/setup/${token}`, signupData).then((res) => {
  //       if (res.status === 200) {
  //         navigate("/login");
  //       }
  //     }),
  // });

  const { mutate: handleRegister, error: handleRegisterError } = useMutation({
    mutationFn: (signupData: SignUpProps) =>  axios.post(`/api/members/setup/${token}`, signupData),

    onError: () => {
      console.error(handleRegisterError);
    },
    onSuccess: () => navigate("/login")
  });

  // const handleCheckToken = useMutation({
  const { mutate: handleCheckToken, error: handleCheckTokenError, isPending: handleRegisterLoading } = useMutation({
    // mutationFn: (token: string) => 
    //   axios.post("/api/members/token/check", { token: token}).then(res => {
    //     if(res.status === 200) {
    //       setIsValidToken(true)
    //     }
    //     else setIsValidToken(false)
    //   })
    mutationFn: (token: string) => axios.post("/api/members/token/check", { token: token}),

    onError: () => {setIsValidToken(false); console.log(handleCheckTokenError)},

    onSuccess: () => setIsValidToken(true)
  })

  const validationSchema = Yup.object({
    name: Yup.string()
      .required("Name is required")
      .min(3, "Name should be at least 3 characters long")
      .nullable(),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password should be at least 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(passwordRegex, "Password should consist of at least: one capital letter, one lowercase letter, a number and a special character")
      .nullable(),
  });

  const { register, handleSubmit,  formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const onError = () => {
    console.log("wrong");
  };

  useEffect(() => {

    
    // token && handleCheckToken.mutate(token)
    token && handleCheckToken(token)
    
  // }, [token, isValidToken, handleRegisterLoading]);
  }, [token, isValidToken]);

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
        <Heading>Black Vipers Squad!</Heading>
        {handleRegisterLoading && 
          <>
            <Spinner thickness='4px' speed='0.65s' color="main.armyGreenLight" size="hl"/>
            <Text as="span">Please white will check your credentials</Text>
          </>
        }
      </Box>
      {isValidToken ?
        <Box
          width="30%"
          margin="0 auto"
          sx={{
            "@media (max-width: 768px)": {
              width: "90%",
            },
          }}
        >
          <Text mt="1.4rem" fontSize="1.2rem" color="main.white">
            Please Register to continue
          </Text>
          <form
            onSubmit={handleSubmit((values) => handleRegister(values), onError)}
          >
            <Box marginTop="2.5rem">
              <CustomInputField
                fieldName="name"
                placeHolder="Name"
                type="text"
                register={() => register("name")}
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
            <Button bg="main.armyGreen" type="submit">
              REGISTER
            </Button>
          </form>
        </Box>
        :
        <Box>
          <Text>Your registration link has expired. Please contact your administrator for further instructions.</Text>
        </Box>
      }
    </Box>
  );
};

export default LoginPage;
