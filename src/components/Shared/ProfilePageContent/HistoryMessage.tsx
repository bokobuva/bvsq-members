import { Box, Text } from '@chakra-ui/react'
import { HistoryMessageProps } from '../../../utils/types'

const STYLES = {
  boxStyles:{
    borderBottom: "1px solid #5A5A5A",
    fontSize: "14px",
    marginBottom: "1rem"
  },
  titleStyles: {
    
    marginBottom: "0.5rem",
    "& span":{
      fontWeight: "bold",
    }
  }
}

const HistoryMessage = (props: HistoryMessageProps) => {
  return (
    <Box paddingLeft={{base: 0, md: "1rem"}} sx={STYLES.boxStyles}>
      <Text as='p' sx={STYLES.titleStyles}>
        <Text as="span" marginRight="0.5rem">{props.user}</Text>
        {props.messageTitle}
        {props?.reward && <Text as="span" marginLeft="0.5rem">{props?.reward}</Text>}
      </Text>
      <Text as='p' marginLeft="0.5rem">
        {props.clubInfo}
      </Text>
      <Text as='p' marginLeft="0.5rem">
        <Text as="span" marginRight="0.25rem">{props.reward}</Text> {props.playerInfo}
      </Text>
      <Text as='p' marginLeft="0.5rem" marginY="1rem" color="main.darkGrey">
        {props.date}
      </Text>
    </Box>
  )
}

export default HistoryMessage