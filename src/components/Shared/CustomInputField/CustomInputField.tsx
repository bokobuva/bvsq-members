import { useState } from "react"
import { FormControl, Input, InputGroup, InputLeftAddon, Text, Textarea, InputRightElement, IconButton, Icon } from "@chakra-ui/react";
import { WarningIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";
// import { FieldValues, UseFormRegister } from "react-hook-form";

const STYLES = {
  contactFormInputStyles: {
    '& input, & textarea': {
      border: 'none',
      backgroundColor: 'rgba(100, 100, 100, 0.5)',
      outline: 'none',
      outlineOffset: '0',
      color: 'main.white',
      '&::placeholder': {
        color: 'main.customGrey'
      },
      '&:focus-visible': {
        borderColor: 'transparent',
        boxShadow: 'none'
      }
    },
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
    }
  },

  checkoutFormInputStyles:{
    '& input, & textarea': {
      backgroundColor: "rgba(211, 211, 211, 0.6)"
    }
  }
}

type fieldTypeEnum = "password" | "confirmPassword" | "email" | "textArea" | "number"


interface InputFieldProps {
  fieldName: fieldTypeEnum,
  placeHolder: string,
  type?: string,
  // register: (fieldName: fieldTypeEnum) => UseFormRegister<FieldValues>,
  register: (fieldName: fieldTypeEnum) => object,
  errors: any,
  fromContact?: boolean,
  noMb?: boolean
}


const CustomInputField: React.FC<InputFieldProps> = ({ fieldName, placeHolder, type, register, errors, fromContact, noMb }) => {

  const [show, setShow] = useState<boolean>(false)
  const handleClick = () => setShow(!show)

  return (
    <FormControl sx={fromContact ? STYLES.contactFormInputStyles : STYLES.checkoutFormInputStyles }>
      {type === "textArea" ?
        <Textarea
          {...register(fieldName)}
          placeholder={placeHolder}
          resize="vertical"
        />
        :
        (fieldName === 'password' || fieldName === 'confirmPassword') ?
          <InputGroup size='md'>
            <Input
              {...register(fieldName)}
              type={show ? 'text' : 'password'}
              placeholder={placeHolder}
              marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
            />
            <InputRightElement >
              <IconButton
                aria-label="icon"
                size='sm' 
                onClick={handleClick}
                sx={{backgroundColor: "transparent"}}
              >
                <Icon as={show ? ViewOffIcon : ViewIcon} verticalAlign="middle"/>
              </IconButton>
            </InputRightElement>
          </InputGroup>
        :
        <InputGroup>
          {fieldName === 'number' && <InputLeftAddon children="+389" />}
          <Input
            {...register(fieldName)}
            type="text"
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
          />
        </InputGroup>
      }
        <Text
          color="red"
          role="alert"
          textAlign="left"
          marginBottom="0.75rem"
          visibility={errors[fieldName] ? "visible" : "hidden"}
        >
          <WarningIcon />
          {errors[fieldName]?.message || 0}
        </Text>
    </FormControl>
  )
}

export default CustomInputField;