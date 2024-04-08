import { ReactNode, useContext, useEffect } from "react";
import { Box } from "@chakra-ui/react";
import ProtectedPageDrawer from "./ProtectedPageDrawer/ProtectedPageDrawer";
import ProtectedPageFooter from "./ProtectedPageFooter/ProtectedPageFooter";
import ProtectedPageHeader from "./ProtectedPageHeader/ProtectedPageHeader";
import { useDisclosure } from "@chakra-ui/react";
import { Context } from "../../context/ContextProvider";
import { useLocation } from "react-router-dom";

const STYLES = {
  mainWrapper: {
    fontSize: "16px",
    minH: "100dvh",
    backgroundColor: "#0b0d0d",
    overflow: "hidden",
    "@media(min-width: 768px)": {
      paddingLeft: "220px",
    },
  },
  boxWrapper: {
    minH: "calc(100dvh - 114px)",
    padding: "1rem",
    maxWidth: "1200px",
    margin: "0 auto",
    "@media(min-width: 550px)": {
      padding: "2rem",
    },
  },
};

interface ChildrenProps {
  children: ReactNode;
  isTierImage?: boolean;
}

const ProtectedPageLayout = ({ children, isTierImage }: ChildrenProps) => {
  const { isOpen, onOpen, onClose } = useDisclosure();
  const { session } = useContext(Context);
  const { pathname } = useLocation()

  useEffect(() => {
    
    !session && localStorage.setItem("desiredRoute", pathname)

    // session.id === pathname.

  }, [pathname])

  return (
    <>
      {session.id !== 0 && (
        <>
          {!isTierImage ? (
            <>
              <ProtectedPageDrawer isOpen={isOpen} onClose={onClose} />
              <Box sx={STYLES.mainWrapper}>
                <ProtectedPageHeader onOpen={onOpen} userSession={session} />
                <Box paddingTop="4rem">
                  <Box as="main" sx={STYLES.boxWrapper}>
                    {children}
                  </Box>
                </Box>
                <ProtectedPageFooter />
              </Box>
            </>
          ) : (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                backgroundColor: "#0b0d0d",
                minHeight: "100dvh",
              }}
            >
              {children}
            </Box>
          )}
        </>
      )}
    </>
  );
};

export default ProtectedPageLayout;
