import { useState, useContext } from "react";
import {
  Box,
  Heading,
  SimpleGrid,
  Grid,
  GridItem,
  useDisclosure,
  Text,
} from "@chakra-ui/react";
import StyledBox from "../../components/Shared/StyledBox/StyledBox";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import CustomInputField from "../../components/Shared/CustomInputField/CustomInputField";
import { emailRegex, passwordRegex, numberRegex } from "../../utils/regexes";
import * as Yup from "yup";
import DefaultButton from "../../components/Shared/DefaultButton/DefaultButton";
import AvatarImageComponent from "../../components/AvatarImageComponent/AvatarImageComponent";
import ProfileImage from "../../components/Shared/ProfileImage/ProfileImage";
import { AddIcon } from "@chakra-ui/icons";
import { Context } from "../../context/ContextProvider";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

const STYLES = {
  root: {
    "& .chakra-form-control": {
      marginBottom: "0",
    },
  },
  flexWrapperStyles: {
    flexDirection: "column",
    justifyContent: "flex-start",
    "& div.chakra-form-control": {
      width: "100%",
    },
    "& input": {
      margin: 0,
    },
    "@media(min-width: 769px)": {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
      "& div.chakra-form-control": {
        width: "60%",
      },
    },
  },
  profileImageStyles: {
    display: "relative",
    "& input": {
      display: "absolute",
      top: "50%",
      left: "50%",
      transform: "translate(-50%, -50%)",
    },
  },
  gridItemInputWrapper: {
    "& p:has(svg)": {
      fontSize: "14px",
      color: "red",
    },
  },
};

interface DataProps {
  email: string | number | readonly string[] | undefined;
  currentPassword: string | null;
  newPassword?: string | null | undefined;
  confirmPassword?: string | null | undefined;
  token: string | null;
  isConfirmation?: boolean
}

interface ConfirmChangeProps {
  email: string | null;
  currentPassword: string | null;
  newPassword?: string | null | undefined;
  confirmPassword?: string | null | undefined;
  token?: string | null;
  isConfirmation?: boolean
}

const AccountSettings = () => {
  const { session } = useContext(Context);
  const { isOpen, onOpen, onClose } = useDisclosure();
  const [isConfirmation, setIsConfirmation] = useState<boolean>(false)
  const [isPasswordUpdated, setIsPasswordUpdated] = useState<boolean>(false)
  const [isNewPassword, setIsNewPassword] = useState<boolean>(false)

  const [ formData, setFormData ] = useState<DataProps>({
    email: session.email || "",
    currentPassword: null,
    newPassword: null,
    confirmPassword: null,
    token: null
  })


  const validationSchema = Yup.object({
    isConfirmation: Yup.boolean(),
    email: Yup.string()
      .required("E-mail address is required")
      .matches(
        emailRegex,
        'Email should be of typical e-mail construct such as: email@domain.com'
      ),
    currentPassword: Yup.string()
      .required("Please enter your password")
      .min(8, "Password should be at least 8 characters long")
      .max(24, "Password should not be longer than 24 characters")
      .matches(
        passwordRegex,
        "Password should consist of at least: one capital letter, one lowercase letter, a number and a special character"
      ),
    newPassword: 
      isNewPassword ?
        Yup.string()
        .min(8, "Password should be at least 8 characters long")
        .max(24, "Password should not be longer than 24 characters")
        .matches(
          passwordRegex,
          "Password should consist of at least: one capital letter, one lowercase letter, a number and a special character"
        )
        :
        Yup.string().notRequired().nullable(),
    
    confirmPassword:
      isNewPassword ?
        Yup.string()
        .required("You need to confirm your password")
        .oneOf([Yup.ref("newPassword"), ""], "Passwords don't match")
        :
        Yup.string().notRequired().nullable(),
    token: 
      isConfirmation ? 
        Yup.string()
          .required("You have to enter the confirmation code you just received on your email")
          .matches(numberRegex, "Please enter digits only")
          .length(6, "Confirmation code consists of 6 digits only")
          .nullable()
        :
        Yup.string().notRequired().nullable(),
  });

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(validationSchema),
    mode: "onSubmit",
  });

  const { mutate: callChanges, error: callChangesError, isPending: isCallChangePassword } = useMutation({
    mutationFn: async (): Promise<unknown> =>
      axios.post(`/api/members/update-token`, {...formData}),
    onError: () => {
      console.error(callChangesError);
    },
    onSuccess: () => setIsConfirmation(true),
  });

  const { mutate: confirmChangePassword, error: confirmChangePasswordError, isPending: isConfirmChangingPassword } = useMutation({
    mutationFn: async (data: ConfirmChangeProps): Promise<unknown> =>
      axios.post(`/api/members/update`, { ...data }),
    onError: () => {
      console.error(confirmChangePasswordError);
    },
    onSuccess: () => (setIsConfirmation(false), setIsPasswordUpdated(true), onClose()),
  });

  const handleChange = (event: React.FormEvent<HTMLInputElement>) => 
    setFormData({...formData,
      [event.currentTarget.name]: event.currentTarget.value
    })

  const onCallChanges = () => callChanges() // when we click Change settings

  const onConfirmChanges = (submitData: ConfirmChangeProps) => confirmChangePassword(submitData)  // when we click confirm changes

  return (
    <form onSubmit={
      isConfirmation ? 
      handleSubmit(onConfirmChanges) : 
      handleSubmit(onCallChanges)
    }>
      <StyledBox as="section">
        <Heading size="lg">Account Settings</Heading>
        <Grid
          templateRows={{ 
            base: isPasswordUpdated ? "repeat(3, 1fr)" : "repeat(2, 1fr)",
            md: "repeat(1, 1fr)" 
          }}
          templateColumns="repeat(3, 1fr)"
          mb="1.5rem"
          pt="2rem"
          px={{ base: 0, lg: "4rem" }}
          borderBottom="1px solid #7A7A7A"
          sx={STYLES.root}
        >
          <GridItem
            colSpan={{ base: 3, md: 1 }}
            pr={{ base: 0, md: "0.5rem" }}
            height="-webkit-fit-content"
          >
            {/* displaying current profile image */}
            <Box
              onClick={onOpen}
              width="fit-content"
              margin={{base: "0 auto", lg: "0 auto 0 0" }}
              sx={{
                position: "relative",
                "&:hover": {
                  cursor: "pointer",
                  "& button": {
                    opacity: 1,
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
              <ProfileImage image={session.image} fromMembers={false} />
            </Box>

            {/* modal component that pops-up once change prof image button is clicked */}
            {isOpen && (
              <AvatarImageComponent
                onClose={onClose}
                isOpen={isOpen}
              />
            )}
          </GridItem>

          <GridItem
            colSpan={{ base: 3, md: 2 }}
            pl={{ base: 0, md: "0.5rem" }}
            sx={STYLES.gridItemInputWrapper}
            display="flex"
            flexDirection="column"
            justifyContent="space-around"
          >
            <CustomInputField
              fieldName="email"
              placeHolder="E-mail"
              type="email"
              register={() => register("email")}
              errors={errors}
              value={formData.email}
              onChange={handleChange}
            />
            <CustomInputField
              fieldName="currentPassword"
              placeHolder="Current Password"
              type="password"
              register={() => register("currentPassword")}
              errors={errors}
              onChange={handleChange}
            />
            <CustomInputField
              fieldName="newPassword"
              placeHolder="New Password"
              type="password"
              register={() => register("newPassword")}
              errors={errors}
              onChange={(e) => (setIsNewPassword(e.currentTarget.value.length > 0 ? true : false), handleChange(e))}
            />
            <CustomInputField
              fieldName="confirmPassword"
              placeHolder="Confirm Password"
              type="password"
              register={() => register("confirmPassword")}
              errors={errors}
              onChange={handleChange}
            />
          </GridItem>
          {isPasswordUpdated && 
            <GridItem
              colSpan={3}
              rowSpan={1}
              margin="0 auto"
              textAlign="center"
            >
              <Text as="article" align="center" color="yellow !important"> You have successfully updated your password.</Text>
            </GridItem> 
          }
        </Grid>
        
        <SimpleGrid
          columns={1}
          spacing={2}
          maxWidth="250px"
          margin={{base: "0 auto", md: "0 0 0 auto"}}
        >
          <DefaultButton
            type="submit"
            isDisabled={isCallChangePassword || isConfirmation}
            sx={{
              backgroundColor: "main.armyGreen",
              color: "white",
            }}
          >
            {isCallChangePassword ? "Changing setting..." : "Change settings"}
          </DefaultButton>
        </SimpleGrid>
      </StyledBox>
      {isConfirmation && 
        <StyledBox 
          as="section" 
          sx={{
            textAlign: "center",
          }}
        >
          <Box sx={{
            width: "100%",
            "@media(min-width: 1200px)":{
              width: "50%",
              margin: "0 auto"
            }
          }}>
            <Text size='sm' fontStyle="italic" color="main.customGrey" mb="1rem">
              You will receive an email with a six digit code. Write it in the field bellow.
            </Text>
            <CustomInputField
              fieldName="token"
              type="text"
              placeHolder="Confirmation Code"
              register={() => register("token")}
              errors={errors}
              onChange={event => handleChange(event)}
            />
            <DefaultButton
              type="submit"
              isDisabled={isConfirmChangingPassword}
              sx={{
                backgroundColor: "main.armyGreen",
                color: "white",
              }}
              >
              {isConfirmChangingPassword ? "Submitting Confirmation..." : "Confirm changes"}
            </DefaultButton>
          </Box>
        </StyledBox>}
    </form>
  );
};

export default AccountSettings;
