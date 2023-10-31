import { ReactNode } from 'react'
import { Box } from "@chakra-ui/react"

const generateStyles = () => ({
  width: "100%",
  height: "100%",
  "& h2, & p":{
    color: "#E4E6EB",
  },
  "& span":{
    color: "#7A7A7A",
    fontWeight: "bold",
  },
  "& > div":{
    bg: "main.darkGrey",
    padding: '1rem',
    borderRadius: "0.5rem"
  },
})

export type ProtectedPageSectionProps = {
  children?: ReactNode,
  sx?: {}
}

const ProtectedPageSection = ( { children, sx }: ProtectedPageSectionProps ) => {
  const SECTION_STYLES = generateStyles()

  return (
    <Box as='section' sx={{...SECTION_STYLES, ...sx}} >
      <Box>
        {children}
      </Box>
    </Box>
  )
}

export default ProtectedPageSection