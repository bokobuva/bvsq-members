import { useContext } from 'react'
import { Box, Text } from '@chakra-ui/react'
import { HistoryMessageProps } from '../../../utils/types'
import { Context } from '../../../context/ContextProvider'
import { convertDateFormat } from '../../../utils/helper_functions'

const HistoryMessage = (props: HistoryMessageProps) => {

  const { session } = useContext(Context)

  const STYLES = {
    boxStyles:{
      borderBottom: "1px solid #5A5A5A",
      fontSize: "14px",
      marginBottom: "0.25rem",
      paddingTop: "0.5rem",
      paddingBottom: "0.5rem",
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

  const CREATED_AT = convertDateFormat(props.created_at)

  return (
    <Box paddingLeft={{base: 0, md: "1rem"}} sx={STYLES.boxStyles}>
      {props && 
        <>
          <Text as='p' marginLeft="0.5rem">
            &#9733;  <Text as="span" marginRight="0.25rem">{props.member ? props.member.name : session.id === props.user_id ? session.name : ""}</Text> {props.text}
          </Text>
          <Text as='p' sx={STYLES.dateStyles}>
            {CREATED_AT}
          </Text>
        </>
      }
    </Box>
  )
}

export default HistoryMessage