import { ReactNode } from "react";
import { Box } from "@chakra-ui/react";
import { Link } from "react-router-dom";

interface StyledBoxProps {
  id?: string;
  as: "link" | "div" | "section";
  children?: ReactNode;
  sx?: object;
  rest?: object;
  isLink?: boolean;
  to?: string;
  target?: string;
  key?: number;
  overflow?: string;
  maxH?: object;
  padding?: string;
  headingMB?: string;
  paragraphColor?: string;
}

const StyledBox = (props: StyledBoxProps) => {
  const SECTION_STYLES = {
    maxWidth: props.isLink ? "280px" : "100%",
    width: "100%",
    margin: props.isLink ? "0 auto" : "0 auto 1rem auto",
    height: "100%",
    bg: "main.darkGrey",
    borderRadius: "0.5rem",
    overflow: props.overflow || "hidden",
    padding: props.padding || "1rem",
    "&:last-child": {
      marginBottom: "0",
    },
    "& h2, h4, h6": {
      color: "#E4E6EB",
    },
    "& p": {
      color: props.paragraphColor || "main.lightGrey",
    },
    "& h6": {
      marginBottom: props.isLink
        ? "0.5rem"
        : props.headingMB
        ? props.headingMB
        : "1.5rem",
    },
    "& h6 ~ p": {
      margin: "0",
      marginBottom: "0.5rem",
      "&:not(:last-child)": {
        marginBottom: "0 !important",
      },
    },
    "& span": {
      color: "main.customGrey",
      fontWeight: "bold",
    },
  };

  return (
    <>
      {props.as === "link" ? (
        <Box
          as={Link}
          to={props.to}
          target={props.target || "_self"}
          padding="1rem"
          sx={{ ...SECTION_STYLES, ...props.sx }}
          id={props.id}
          {...props.rest}
        >
          {props.children}
        </Box>
      ) : (
        <Box
          as={props.as}
          id={props.id}
          padding="initial"
          sx={{ ...SECTION_STYLES, ...props.sx }}
          {...props.rest}
        >
          {props.children}
        </Box>
      )}
    </>
  );
};

export default StyledBox;
