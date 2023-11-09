import { useState } from 'react'
import { Box, Heading, Button, SimpleGrid, Grid, GridItem, useDisclosure } from '@chakra-ui/react'
import ProtectedPageSection from '../../components/Shared/ProtectedPageSection/ProtectedPageSection'
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInputField from '../../components/Shared/CustomInputField/CustomInputField'
import { emailRegex, passwordRegex } from '../../utils/regexes';
import * as Yup from "yup";
import DefaultButton from '../../components/Shared/DefaultButton/DefaultButton';
import { Link } from 'react-router-dom';
import AvatarImageComponent from '../../components/AvatarImageComponent/AvatarImageComponent';
import ProfileImage from '../../components/Shared/ProfileImage/ProfileImage';
import { USER }  from "../../mock/dummyData"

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
  email: string | null,
  password: string | null,
  newPassword: string | null,
}

const AccountSettings = () => {
  const [profileImg, setProfileImg] = useState<string | null>(USER.image)
  const { isOpen, onOpen, onClose } = useDisclosure()

  const validationSchema = Yup.object({
    email: Yup.string()
      .required("E-mail address is required")
      .matches(
        emailRegex,
        "Email should be of typical e-mail construct such as email@domain.com"
      )
      .nullable(),
    password: Yup.string()
      .required("Password is required")
      .min(8, "Password should be atleast 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(passwordRegex, "Password should consist of atleast: one capital letter, one lowercase letter, a number and a special character")
      .nullable(),
    newPassword: Yup.string()
      .required("Password is required")
      .min(8, "Password should be atleast 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(passwordRegex, "Password should consist of atleast: one capital letter, one lowercase letter, a number and a special character")
      .nullable(),
    confirmNewPassword: Yup.string()
      .required("You need to confirm your password")
      .oneOf([Yup.ref("newPassword"), ""], "Passwords don't match")
      .nullable(),
  })


  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const onSubmit = (data: SubmitProps) => { 
    const {confirmPassword, ...submitObject} = {...data, image: profileImg}

    return submitObject
  }
  // const onChange = (event => console.log("event.target", event)

  

  return (
    <ProtectedPageSection>
      <Box py="4">
        <Heading size='md'>
          Account Settings
        </Heading>
      </Box>
      <Box py="4">
        <form onSubmit={handleSubmit(onSubmit)}>
          <Grid
            templateRows={{base:'repeat(2, 1fr)', md: 'repeat(1, 1fr)'}} 
            templateColumns='repeat(3, 1fr)'
            mb="1.5rem"
            pb="1.5rem"
            borderBottom="1px solid #7A7A7A"
            sx={STYLES.root}
          >
            <GridItem colSpan={{base: 3, md: 1}} pr={{base: 0, md: "0.5rem"}} mb={{base :"1.5rem", md: 0}}>
              {/* displaying current profile image */}
              <Box sx={{width: "fit-content", margin: "0 auto"}}>
                <ProfileImage image={profileImg} fromMembers={false}/>
                <DefaultButton bg='orange.600' onClick={onOpen}>Change Profile Image</DefaultButton>
              </Box>

              {/* modal component that pops-up once change prof image button is clicked */}
              {isOpen && <AvatarImageComponent 
                setProfileImg={setProfileImg}
                onCloseModal={onClose}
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
                noMb
              />
              <CustomInputField
                fieldName="password"
                placeHolder="Password"
                register={() => register("password")}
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
          <SimpleGrid columns={{base:2, sm: 2}} spacing={2} maxWidth="400px" ml="auto">
            <Button
              as={Link}
              to="/auth/my-profile"
            >
              Cancel
            </Button>
            <DefaultButton 
              type="submit"
              sx={{
                backgroundColor: "main.armyGreen",
                color: "white"
              }}
            >
              Save
            </DefaultButton>
          </SimpleGrid>
        </form>
      </Box>
    </ProtectedPageSection>
  )
}

export default AccountSettings