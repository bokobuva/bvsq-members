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

interface InputFieldProps {
  fieldName: string;
  placeHolder: string;
  type: string;
  register: (fieldName: string) => object;
  errors: any;
  noMb?: boolean;
  value?: string | number | readonly string[] | undefined;
  onChange?: (event: React.FormEvent<HTMLInputElement>) => void;
}

const CustomInputField: React.FC<InputFieldProps> = ({ fieldName, placeHolder, type, register, errors, noMb, value, onChange }) => {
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
      )
      : 
      type === "password" ? (
        <InputGroup size="md">
          <Input
            {...register(fieldName)}
            type={show ? "text" : "password"}
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.75rem"}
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
            type={type}
            placeholder={placeHolder}
            marginBottom={errors?.[fieldName] || noMb ? 0 : "1.75rem"}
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
        fontSize="0.75rem"
        marginTop="0.25rem"
        display={errors[fieldName] ? "block" : "none"}
      >
        <WarningIcon verticalAlign="sub" />
        {errors[fieldName]?.message || 0}
      </Text>
    </FormControl>
  );
};

export default CustomInputField;
