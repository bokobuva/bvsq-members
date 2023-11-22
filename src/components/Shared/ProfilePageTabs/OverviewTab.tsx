import { Box, Heading, Flex } from '@chakra-ui/react'
import StyledBox from '../StyledBox/StyledBox'
import { MemberProps } from '../../../utils/types'

const OverviewTab = ({ id, name }: MemberProps) => {

  

  return (
    <Flex
      width="100%"
      flexDirection={{base: "column", lg: "row"}}
      as="section"
    >

      {/* history data */}
      <Box 
        width={{base: "100%", lg: "33.333%"}}
        pr={{base: "0", lg: "0.5rem"}}
        mb={{base: "1rem", lg: "0"}}
        flexGrow={1}
      >
        <StyledBox
          as="div"
        >
          <Heading as="h6" fontSize="1.275rem">
            History of Activities
          </Heading>
        </StyledBox>
        <StyledBox
          as="div"
        >
          <Box />
        </StyledBox>
      </Box>

      {/* feeds */}
        <StyledBox
          as="div"
          sx={{
            width: "100%",
            marginLeft: "0",
            "@media(min-width: 992px)":{
              width: "66.666%",
              marginLeft: "0.5rem",
              flexGrow: "0"
            }
          }}
        >
        </StyledBox>
    </Flex>
  )
}

export default OverviewTab