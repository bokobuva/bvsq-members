import { ReactNode } from 'react'
import { Box } from "@chakra-ui/react"
import { Link} from 'react-router-dom'

interface ProtectedPageSectionProps {
  children?: ReactNode,
  sx?: object
  rest?: object,
  isLink?: boolean
  to?: string | undefined
}

const ProtectedPageSection = ( { children, sx, to, isLink, rest  }: ProtectedPageSectionProps ) => {

  const SECTION_STYLES = {
    maxWidth: isLink ? "280px" : "100%",
    width: "100%",
    margin: isLink ? "0 auto" : "0 auto 1rem auto",
    height: "100%",
    bg: "main.darkGrey",
    borderRadius: "0.5rem",
    overflow: "hidden",
    "&:last-child":{
      marginBottom: "0",
    },
    "& h2, h4, h6, p":{
      color: "#E4E6EB",
    },
    "& h6":{
      marginBottom: isLink ? "0.5rem" : "1.5rem",
    },
    "& h6 ~ p":{
      margin: "0",
      marginBottom: "0.5rem",
      "&:not(:last-child)":{
        marginBottom: "0 !important"
      }
    },
    "& span":{
      color: "main.customGrey",
      fontWeight: "bold",
    },
    "& > div":{
      padding: isLink ? "0" : '1rem',
      borderRadius: "0.5rem"
    },
  }
  
  return (
    <Box 
      as={isLink ? Link : 'section'} 
      to={to}
      padding={isLink ? "1rem" : "initial"}
      sx={{...SECTION_STYLES, ...sx}} 
      {...rest}
    >
        {children}
    </Box>
  )
}

export default ProtectedPageSection