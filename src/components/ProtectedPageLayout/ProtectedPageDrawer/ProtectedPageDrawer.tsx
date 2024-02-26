import {
  Box,
  CloseButton,
  Drawer,
  DrawerContent,
  Divider,
  VStack,
} from "@chakra-ui/react";
import smokeBackground from "../../../static/smoke.jpg";
import { Link } from "react-router-dom";
import { Image } from "@chakra-ui/react";
import Logo from "../../../static/logo.png";
import NavItem from "../ProtectedPageHeader/NavItem";

interface SidebarContentProps {
  onClose: () => void;
  display?: object;
  bg?: string;
}

interface ProtectedPageDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ProtectedPageDrawer({
  isOpen,
  onClose,
}: ProtectedPageDrawerProps) {
  return (
    <Box minH="100vh" width="fit-content" position="fixed" zIndex={99999}>
      <SidebarContent
        onClose={onClose}
        display={{ base: "none", md: "block" }}
        bg="main.darkGrey"
      />
      <Drawer
        isOpen={isOpen}
        placement="left"
        onClose={onClose}
        returnFocusOnClose={false}
        onOverlayClick={onClose}
      >
        <DrawerContent maxW="220px" zIndex={99999}>
          <SidebarContent onClose={onClose} />
        </DrawerContent>
      </Drawer>
    </Box>
  );
}

const SidebarContent = ({ onClose, bg, display }: SidebarContentProps) => {
  const STYLES = {
    dimmedDiv: {
      backgroundImage: `url(${smokeBackground})`,
      backgroundPosition: "center",
      backgroundSize: "cover",
      filter: "brightness(0.75)",
      position: "relative",
      minHeight: "100vh",
    },
    bringToFront: {
      zIndex: "100 !important",
    },
    logoBoxStyles: {
      width: "70%",
      margin: "0 auto",
      display: "block",
    },
  };

  // The following two arrays represent the routes towards the corresponding public and the pages with authorized access
  const PrivateRoutes = [
    { name: "My Profile", href: "/auth/my-profile" },
    { name: "Account Settings", href: "/auth/account-settings" },
    { name: "Members", href: "/auth/members" },
  ];
  const PublicRoutes = [
    { name: "Gallery", href: "/gallery" },
    { name: "News", href: "/news" },
    { name: "Shop", href: "/shop" },
    { name: "Contact", href: "/#contact" },
    { name: "Shopping cart", href: "cart" },
  ];

  return (
    <Box
      w={{ base: "full", md: "220px" }}
      pos="fixed"
      h="full"
      sx={STYLES.dimmedDiv}
      py="0.5rem"
      bg={bg}
      display={display}
      as="nav"
    >
      <Box>
        <Box color="main.lightGrey">
          <CloseButton
            marginLeft="auto"
            display={{ base: "flex", md: "none" }}
            onClick={onClose}
            color="whiteAlpha.900"
          />
        </Box>
        <VStack align="space-between">
          <Box as={Link} to="/" sx={STYLES.logoBoxStyles}>
            <Image src={Logo} width={154} alt="Image of the team logo" />
          </Box>
          <Box>
            {PrivateRoutes.map((link) => (
              <NavItem key={link.name} name={link.name} to={link.href} />
            ))}
          </Box>
          <Divider />
          <Box>
            {PublicRoutes.map((link) => (
              <NavItem key={link.name} name={link.name} to={link.href} />
            ))}
          </Box>
        </VStack>
      </Box>
    </Box>
  );
};
