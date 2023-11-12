import { ReactNode } from 'react'
import { Box } from "@chakra-ui/react"

const SECTION_STYLES = {
  width: "100%",
  height: "100%",
  "& h2, & p":{
    color: "#E4E6EB",
  },
  "& span":{
    color: "main.customGrey",
    fontWeight: "bold",
  },
  "& > div":{
    bg: "main.darkGrey",
    padding: '1rem',
    borderRadius: "0.5rem"
  },
}

interface ProtectedPageSectionProps {
  children?: ReactNode,
  sx?: {}
  rest?: object
}

const ProtectedPageSection = ( { children, sx, rest }: ProtectedPageSectionProps ) => {

  return (
    <Box as='section' sx={{...SECTION_STYLES, ...sx}} {...rest}>
      <Box>
        {children}
      </Box>
    </Box>
  )
}

export default ProtectedPageSection