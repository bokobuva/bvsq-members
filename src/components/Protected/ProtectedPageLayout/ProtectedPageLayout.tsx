import { ReactNode } from 'react'
import { Box } from '@chakra-ui/react'
import ProtectedPageDrawer from '../ProtectedPageDrawer/ProtectedPageDrawer'
import ProtectedPageFooter from '../ProtectedPageFooter/ProtectedPageFooter'
import ProtectedPageHeader from '../ProtectedPageHeader/ProtectedPageHeader'
import { useDisclosure } from '@chakra-ui/react'
import USER from "../../Shared/MemberInfoSection/MemberInfoSection"

const STYLES = {
  mainWrapper: {
    minH: "100dvh",
    width: "100%",
    backgroundColor: "#0b0d0d",
    "@media(min-width: 769px)":{
      paddingLeft: "220px"
    }
  },
  boxWrapper: {
    minHeight: "calc(100dvh - 115px)",
    padding: "1rem",
    maxWidth:'1200px',
    margin:"0 auto",
    "& > section:not(:last-of-type)":{
      marginBottom: "1rem"
    },
    "@media(min-width: 550px)":{
      padding: "2rem"
      
    },    
    "@media(min-width: 769px)":{
      "& > section:not(:last-of-type)":{
        marginBottom: "2rem"
      },
    },    
    
  },
}

type ChildrenProps = {
  children: ReactNode
}



const ProtectedPageLayout = ({ children }: ChildrenProps) => {
  const {isOpen, onOpen, onClose} = useDisclosure()

  return (
      <Box width="100vw">
        <ProtectedPageDrawer isOpen={isOpen} onClose={onClose} />
        <Box sx={STYLES.mainWrapper}>
          <ProtectedPageHeader onOpen={onOpen} loggedUser={USER}/>
          <Box paddingTop='4rem' >
            <Box as='main' sx={STYLES.boxWrapper}>
              {children}
            </Box>
          </Box>
          <ProtectedPageFooter />
        </Box>
      </Box>
  )
}

export default ProtectedPageLayout