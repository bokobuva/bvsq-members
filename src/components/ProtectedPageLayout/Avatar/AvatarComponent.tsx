import { useContext } from "react";
import axios from "axios";
import {
  Wrap,
  WrapItem,
  Avatar,
  Menu,
  MenuList,
  MenuItem,
  useBoolean,
  Box,
  MenuButton,
  Text,
  Divider,
} from "@chakra-ui/react";
import { Link, useNavigate } from "react-router-dom";
import AvatarImage from "../../../static/avatar.jpg";
import { SessionProps } from "../../../utils/types";
import { useMutation } from "@tanstack/react-query";
import { Context, initialSession } from "../../../context/ContextProvider";

const STYLES = {
  avatarStyles: {
    "& img": {
      filter: "grayscale(200%) brightness(60%)",
    },
  },
  menuListStyles: {
    filter: "brightness(0.75)",
    backgroundColor: "#0b0d0d",
    border: "none",
    padding: "0.5rem",
  },
  menuItemStyles: {
    backgroundColor: "#0b0d0d",
    color: "#F2F2F2",
    padding: "0.5rem",
    "&:hover": {
      backgroundColor: "rgba(31, 31, 31, 0.7)",
      color: "rgba(242, 242, 242, 0.8)",
    },
  },
  menuItemNameStyles: {
    backgroundColor: "#0b0d0d",
    color: "#F2F2F2",
    padding: "0.5rem",
    "&:hover":{
      cursor: "initial"
    }
  },
};

const AvatarComponent = (props: SessionProps) => {
  const { session, setSession } = useContext(Context)

  const [, setIsOpenDropDown] = useBoolean();
  const navigate = useNavigate()
  const sessionImage = props.image ? `/cdn/${props.image}` : AvatarImage  

  const handleLogoutFromServer = useMutation({
    mutationFn: () =>
      axios
        .post("/api/logout")
        .then(() => (setSession(initialSession), localStorage.removeItem("desiredRoute"), navigate("/login"))),
  });

  return (
    <Menu>
      <Wrap as={MenuButton}>
        <WrapItem>
          <Avatar
            src={sessionImage}
            _hover={{ cursor: "pointer" }}
            onClick={setIsOpenDropDown.toggle}
          />
        </WrapItem>
      </Wrap>
      <MenuList sx={STYLES.menuListStyles}>
        <MenuItem sx={STYLES.menuItemNameStyles}>
          <Text size="sm" fontWeight="bold" fontSize="1.25rem">
            {props.name}
          </Text>
        </MenuItem>
        <Divider />
        <MenuItem sx={STYLES.menuItemStyles}>
          {/* <Box as={Link} to="/auth/my-profile"> */}
          <Box as={Link} to={`/auth/members/${session.id}`}>
            My Profile
          </Box>
        </MenuItem>
        <MenuItem sx={STYLES.menuItemStyles}>
          <Box as={Link} to="/auth/account-settings">
            Account settings
          </Box>
        </MenuItem>
        <Divider />
        <MenuItem
          sx={STYLES.menuItemStyles}
          onClick={() => handleLogoutFromServer.mutate()}
        >
          Sign Out
        </MenuItem>
      </MenuList>
    </Menu>
  );
};

export default AvatarComponent;
