import { useState } from "react";
import {
  FormControl,
  Input,
  InputGroup,
  InputLeftAddon,
  Text,
  Textarea,
  InputRightElement,
  IconButton,
  Icon,
} from "@chakra-ui/react";
import { WarningIcon, ViewIcon, ViewOffIcon } from "@chakra-ui/icons";

const STYLES = {
  inputStyles: {
    "& input, & textarea": {
      border: "none",
      backgroundColor: "rgba(211, 211, 211, 0.6)",
      outline: "none",
      outlineOffset: "0",
      "&::placeholder": {
        color: "gray.800",
      },
      "&:focus-visible": {
        borderColor: "transparent",
        boxShadow: "none",
      },
    },
    "& svg": {
      fontSize: "13px",
      margin: "0 0.25rem 0.25rem 0",
      verticalAlign: "sub",
    },
  },
};

type fieldNameEnum =
  | "password"
  | "newPassword"
  | "confirmPassword"
  | "email"
  | "textArea"
  | "number"
  | "title"
  | "token";
interface InputFieldProps {
  fieldName: fieldNameEnum;
  placeHolder: string;
  type?: string;
  register: (fieldName: fieldNameEnum) => object;
  errors: any;
  noMb?: boolean;
  disabled?: boolean;
  value?: string | number | readonly string[] | undefined;
  onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
}

const CustomInputField: React.FC<InputFieldProps> = ({
  fieldName,
  placeHolder,
  type,
  register,
  errors,
  noMb,
  disabled,
  value,
  onChange
}) => {
  const [show, setShow] = useState<boolean>(false);
  const handleClick = () => setShow(!show);

  return (
    <FormControl sx={STYLES.inputStyles}>
      {type === "textArea" ? (
        <Textarea
          {...register(fieldName)}
          placeholder={placeHolder}
          resize="vertical"
        />
      ) : fieldName === "newPassword" || fieldName === "confirmPassword" ? (
        <InputGroup size="md">
          <Input
            {...register(fieldName)}
            type={show ? "text" : "password"}
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
            onChange={onChange}
          />
          <InputRightElement>
            <IconButton
              aria-label="icon"
              size="sm"
              onClick={handleClick}
              sx={{ backgroundColor: "transparent" }}
            >
              <Icon as={show ? ViewOffIcon : ViewIcon} verticalAlign="middle" />
            </IconButton>
          </InputRightElement>
        </InputGroup>
      ) : (
        <InputGroup>
          {fieldName === "number" && <InputLeftAddon children="+389" />}
          <Input
            {...register(fieldName)}
            type={type && type === "email" ? "email" : "text"}
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.5rem"}
            isDisabled={disabled}
            value={value}
            onChange={onChange}
          />
        </InputGroup>
      )}
      <Text
        color="red !important"
        role="alert"
        textAlign="left"
        marginBottom="0.75rem"
        visibility={errors[fieldName] ? "visible" : "hidden"}
      >
        <WarningIcon />
        {errors[fieldName]?.message || 0}
      </Text>
    </FormControl>
  );
};

export default CustomInputField;
