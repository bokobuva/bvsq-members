import { Box, Text } from '@chakra-ui/react'
import { HistoryMessageProps } from '../../../utils/types'

const HistoryMessage = (props: HistoryMessageProps) => {

  const STYLES = {
    boxStyles:{
      borderBottom: "1px solid #5A5A5A",
      fontSize: "14px",
      marginBottom: "0.25rem",
      "& span":{
        fontWeight: "bold",
        color: "main.armyGreenLight !important"
      },
    },
    titleStyles: {
      marginBottom: "0.5rem",
    },
    dateStyles: {
      color: "main.customGrey !important",
      margin: "1rem 0 1rem 0.5rem",
      fontSize: "0.75rem",
      fontWeight: "bold"
    }
  }

  return (
    <Box paddingLeft={{base: 0, md: "1rem"}} sx={STYLES.boxStyles}>
      <Text as='p' sx={STYLES.titleStyles} padding="0.25rem">
        {/* <Text as="span" marginRight="0.5rem">{props.user}</Text> */}
        <Text as="span" marginRight="0.5rem">{props.userId}</Text>
        {/* {props.messageTitle} */}
        {props.body ? props.body : props.title}
        {/* {props?.reward && <Text as="span" marginLeft="0.5rem">{props?.reward}</Text>} */}
      </Text>
      <Text as='p' marginLeft="0.5rem">
        {/* &#9733;  {props.clubInfo} */}
        &#9733;  {props.body ? props.body : props.completed}
      </Text>
      <Text as='p' marginLeft="0.5rem">
        {/* &#9733;  <Text as="span" marginRight="0.25rem">{props.reward}</Text> {props.playerInfo} */}
        &#9733;  <Text as="span" marginRight="0.25rem">{props.userId}</Text> {props.title}
      </Text>
      <Text as='p' sx={STYLES.dateStyles}>
        {props.completed}
      </Text>
    </Box>
  )
}

export default HistoryMessage