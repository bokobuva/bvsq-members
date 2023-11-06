import { Heading, Box } from "@chakra-ui/react"
import AvatarComponent from '../Avatar/AvatarComponent';
import MobileNavItem from './MobileNavItem';
import { LoggedUserProps } from "../../../utils/types";

const STYLES = { 
  headerStyles: {
    position: "fixed",
    left: 0,
    right: 0,
    display:"flex",
    alignItems: "center",
    justifyContent:"space-between",
    height: "4rem",
    backgroundColor: 'main.darkGrey',
    color: "white",
    paddingLeft: "1rem",
    paddingRight: "1rem",
    borderBottom: "1px solid grey",
    zIndex: "11",
    "@media(min-width: 550px)":{
      paddingLeft: "2rem",
      paddingRight: "2rem",
    },
    "@media(min-width: 769px)":{
      left: "220px"
    }
  },
  titleStyles: {
    textAlign: "center",
    width: "70%",
    "@media(min-width: 400px)":{
      width: "90%",
      textAlign: "center"
    },
    "@media(min-width: 769px)":{
      textAlign: "left"
    }
  }
}

interface HeaderProps {
  onOpen: () => void,
  loggedUserData: LoggedUserProps
}


const ProtectedPageHeader = ({ onOpen, loggedUserData }: HeaderProps) => {
  
  const { user } = loggedUserData

  return (
    <>
      <Box sx={STYLES.headerStyles}>

        <MobileNavItem onOpen={onOpen}/>

        <Heading fontSize={{base: "1rem", sm: '1.5rem'}} sx={STYLES.titleStyles}>
          BVSQ Members' space
        </Heading>

        
        <AvatarComponent user={user}/>
      </Box>
    </>
  )
}

export default ProtectedPageHeader