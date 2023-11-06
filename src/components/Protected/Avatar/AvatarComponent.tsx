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
  Divider 
} from '@chakra-ui/react'
import { Link } from "react-router-dom"
import AvatarImage from "../../../static/avatar.jpg"
import { LoggedUserProps } from '../../../utils/types'

const STYLES = {
  avatarStyles:{
    "& img":{
      filter: "grayscale(200%) brightness(60%)",
    }
  },
  menuListStyles: {
    filter: "brightness(0.75)",
    backgroundColor: "#0b0d0d", 
    border: "none",
    padding: "0.5rem"
  },
  menuItemStyles:{
    backgroundColor: "#0b0d0d",
    color: "#F2F2F2",
    padding: "0.5rem",
    "&:hover":{
      backgroundColor: "rgba(31, 31, 31, 0.7)",
      color: "rgba(242, 242, 242, 0.8)"
    }
  }
}


const AvatarComponent = (props: LoggedUserProps) => {
  const [isOpenDropDown, setIsOpenDropDown] = useBoolean()

  console.log("propsAvatar", props)

  return (
    <Menu >
      <Wrap as={MenuButton}>
        <WrapItem>
          <Avatar
            src={props.user.image ?? AvatarImage}
            // sx={!props.image && STYLES.avatarStyles}
            _hover={{cursor: "pointer"}}
            onClick={setIsOpenDropDown.toggle}
          />
        </WrapItem>
        
      </Wrap>
      <MenuList sx={STYLES.menuListStyles}>
        <MenuItem sx={STYLES.menuItemStyles}>
          <Text size="sm" fontWeight="bold" fontSize="1.25rem">
            {props.user.name}
          </Text>
        </MenuItem>
        <Divider />
        <MenuItem sx={STYLES.menuItemStyles}>
          <Box 
            as={Link}
            to='/auth/my-profile'
          >
            My Profile
          </Box>
        </MenuItem>
        <MenuItem sx={STYLES.menuItemStyles}>
          <Box 
            as={Link} 
            to='/auth/account-settings'
          >
            Account settings
          </Box>
        </MenuItem>
        <Divider />
        <MenuItem sx={STYLES.menuItemStyles} 
          // onClick={signOut}
        >
          Sign Out
        </MenuItem>
      </MenuList>
    </Menu>
  )
}

export default AvatarComponent