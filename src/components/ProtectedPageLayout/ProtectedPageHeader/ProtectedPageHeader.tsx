import { Heading, Box } from "@chakra-ui/react";
import AvatarComponent from "../Avatar/AvatarComponent";
import MobileNavItem from "./MobileNavItem";
import { SessionProps } from "../../../utils/types";

const STYLES = {
  headerStyles: {
    position: "fixed",
    left: 0,
    width: "calc(100dvw - 220px)",
    // right: 0,
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    height: "4rem",
    backgroundColor: "main.darkGrey",
    color: "white",
    paddingLeft: "1rem",
    paddingRight: "1rem",
    borderBottom: "1px solid grey",
    zIndex: "11",
    "@media(min-width: 768px)": {
      left: "220px",
    },
    "@media(min-width: 550px)": {
      paddingLeft: "2rem",
      paddingRight: "2rem",
    },
    "@media(max-width: 768px)": {
      width: "100dvw",
    },
  },
  titleStyles: {
    textAlign: "center",
    width: "70%",
    "@media(min-width: 400px)": {
      width: "90%",
      textAlign: "center",
    },
    "@media(min-width: 768px)": {
      textAlign: "left",
    },
  },
};

interface HeaderProps {
  onOpen: () => void;
  userSession: SessionProps;
}

const ProtectedPageHeader = ({ onOpen, userSession }: HeaderProps) => {
  return (
    <>
      <Box sx={STYLES.headerStyles}>
        <MobileNavItem onOpen={onOpen} />

        <Heading
          fontSize={{ base: "1rem", sm: "1.5rem" }}
          sx={STYLES.titleStyles}
        >
          BVSQ Members' space
        </Heading>

        <AvatarComponent {...userSession} />
      </Box>
    </>
  );
};

export default ProtectedPageHeader;
