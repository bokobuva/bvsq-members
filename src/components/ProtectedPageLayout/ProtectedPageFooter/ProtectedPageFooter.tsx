import { Box, Flex, Text } from '@chakra-ui/react'
import OutterLink from '../../Shared/OutterLink/OutterLink'

const STYLES = {
  footerMainStyles:{
    height: "50px",
    width: "100%",
    position: "static",
    right: 0,
    backgroundColor: 'main.darkGrey',
    alignItems: "center",
    justifyContent: "space-between",
    color: "white",
    paddings: "0 1rem",
    "& p": {
      display: "none",
    },
    "@media(min-width: 550px)":{
      paddingLeft: "2rem",
      paddingRight: "2rem",
      "& p":{
        display: "inline-block",
      }
    },
  }
}


const ProtectedPageFooter = () => {

  const CURRENT_YEAR = new Date().getFullYear()

  return (
    <Flex sx={STYLES.footerMainStyles}>
        <Box sx={{fontSize: "14px"}}>&copy; {`${CURRENT_YEAR} Black Vipers Squad.`} <Text as="p">All rights reserved</Text></Box>
        <Box>
          <OutterLink
            name="youtube"
            link="https://www.youtube.com/watch?v=g9wvjJTKF8A"
            style={{ marginRight: '1em' }}
          />
          <OutterLink
            name="instagram"
            link="https://www.instagram.com/blackviperssquad/"
          />
        </Box>
    </Flex>
  )
}

export default ProtectedPageFooter