import { useState, useContext, useEffect } from 'react'
import { Box, Heading, Button, SimpleGrid, Grid, GridItem, useDisclosure, Text } from '@chakra-ui/react'
import StyledBox from '../../components/Shared/StyledBox/StyledBox'
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInputField from '../../components/Shared/CustomInputField/CustomInputField'
import { passwordRegex } from '../../utils/regexes';
import * as Yup from "yup";
import DefaultButton from '../../components/Shared/DefaultButton/DefaultButton';
import { Link } from 'react-router-dom';
import AvatarImageComponent from '../../components/AvatarImageComponent/AvatarImageComponent';
import ProfileImage from '../../components/Shared/ProfileImage/ProfileImage';
import { AddIcon } from '@chakra-ui/icons';
import { Context } from '../../context/ContextProvider';
import { useMutation } from '@tanstack/react-query';
import axios from 'axios';

const STYLES = {
  root:{
    "& .chakra-form-control":{
      marginBottom: "0"
    }
  },
  flexWrapperStyles: {
    flexDirection: "column",
    justifyContent: "flex-start",
    "& div.chakra-form-control":{
      width: "100%"
    },
    "& input":{
      margin: 0
    },
    "@media(min-width: 769px)":{
      flexDirection: "row",
      justifyContent:"space-between",
      alignItems: "center",
      "& div.chakra-form-control":{
        width: "60%"
      },
    }
  },
  profileImageStyles:{
    display: "relative",
    "& input":{
      display: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)"
    }
  },
  gridItemInputWrapper: {
    "& p": {
      color: "red"
    },
  }
}

interface SubmitProps {
  newPassword: string | null,
  confirmPassword: string | null
}

const AccountSettings = () => {
  const { session } = useContext(Context)
  const [profileImg, setProfileImg] = useState<string | null>(null)
  const { isOpen, onOpen, onClose } = useDisclosure()

  const validationSchema = Yup.object({
    email: Yup.string().notRequired(),
    newPassword: Yup.string()
      .required("Password is required")
      .min(8, "Password should be atleast 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(passwordRegex, "Password should consist of at least: one capital letter, one lowercase letter, a number and a special character")
      .nullable(),
    confirmPassword: Yup.string()
      .required("You need to confirm your password")
      .oneOf([Yup.ref("newPassword"), ""], "Passwords don't match")
      .nullable(),
  })


  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const { mutate: changePassword, error: changePasswordError, isPending: isChangingPassword } = useMutation({
    mutationFn: async (newPassword: string| null): Promise<unknown> =>
      axios.post(`/api/reasons`, {newPassword}),
    onError: () => {
      console.error(changePasswordError);
    },
    onSuccess: () => onClose(),
  });


  const onSubmit = (data: SubmitProps) => {
    if(data) {
      const { newPassword } = data
      return changePassword(newPassword)
    }
  }

  useEffect(() => {
    session.image ? setProfileImg(`/cdn/${session.image}`) : null
  }, [session])

  return (
    <StyledBox as="section">
      <Heading size='lg'>
        Account Settings
      </Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Grid
          templateRows={{base:'repeat(2, 1fr)', md: 'repeat(1, 1fr)'}} 
          templateColumns='repeat(3, 1fr)'
          mb="1.5rem"
          py="2rem"
          px={{base: 0, lg: "4rem"}}
          borderBottom="1px solid #7A7A7A"
          sx={STYLES.root}
        >
          <GridItem colSpan={{base: 3, md: 1}} pr={{base: 0, md: "0.5rem"}} mb={{base :"1.5rem", md: 0}}>
            {/* displaying current profile image */}
            <Box 
              onClick={onOpen}
              width="fit-content" 
              marginRight={{base: "0", lg: "auto"}}
              sx={{
                position: "relative",
                "&:hover": {
                  cursor: "pointer",
                  "& button":{
                    opacity: 1
                  },
                  "& img": {
                    opacity: "0.3",
                  },
                },
              }}
            >
              <Box
                as="button" 
                sx={{
                  transition: ".5s ease",
                  opacity: 0,
                  position: "absolute",
                  top: "50%",
                  left: "50%",
                  transform: "translate(-50%, -50%)",
                  textAlign: "center",
                  width: "80%",
                  "& button": {
                    marginTop: "2rem",
                  },
                }}
                
              >
                <Text>Change image</Text>
                <AddIcon color="white" />
              </Box>
              <ProfileImage image={profileImg} fromMembers={false}/>
              
            </Box>

            {/* modal component that pops-up once change prof image button is clicked */}
            {isOpen && 
            <AvatarImageComponent 
              setProfileImg={setProfileImg}
              onClose={onClose}
              isOpen={isOpen}
            />}
          </GridItem>

          <GridItem 
            colSpan={{base: 3, md: 2}}
            pl={{base: 0, md: "0.5rem"}}
            sx={STYLES.gridItemInputWrapper}
            display="flex"
            flexDirection="column"
            justifyContent="space-around"
          >
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              register={() => register("email")}
              errors={errors}
              value={session.email}
              disabled
              noMb
            />
            <CustomInputField
              fieldName="newPassword"
              placeHolder="Password"
              register={() => register("newPassword")}
              errors={errors}
              noMb
            />
            <CustomInputField
              fieldName="confirmPassword"
              placeHolder="Confirm Password"
              register={() => register("confirmPassword")}
              errors={errors}
              noMb
            />
          </GridItem>
        </Grid>
        <SimpleGrid 
          columns={{base:2, sm: 2}}
          spacing={2}
          maxWidth="400px"
          ml="auto"
        >
          <Button
            as={Link}
            to="/auth/my-profile"
          >
            Cancel
          </Button>
          <DefaultButton 
            type="submit"
            isDisabled={isChangingPassword}
            sx={{
              backgroundColor: "main.armyGreen",
              color: "white"
            }}
          >
            {isChangingPassword ? "Changing Password..." : "Save"}
          </DefaultButton>
        </SimpleGrid>
      </form>
    </StyledBox>
  )
}

export default AccountSettings