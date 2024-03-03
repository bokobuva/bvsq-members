import StyledBox from '../StyledBox/StyledBox'
import { Heading, Box } from '@chakra-ui/react'
import HistoryMessage from './HistoryMessage'
import { HistoryMessageProps } from '../../../utils/types'
// // import { HistoryDummyData } from '../../../mock/dummyData'
// // import { useQuery, useInfiniteQuery } from '@tanstack/react-query'
// import { InfiniteData, useInfiniteQuery } from '@tanstack/react-query'
// import axios from 'axios'
// import { InfiniteData } from '@tanstack/react-query'
import { useFetchHistory } from '../../../hooks/hooks'
import DefaultButton from '../DefaultButton/DefaultButton'

interface HistoryBoxProps {
  title: string;
}



const HistoryBox = ({ title }: HistoryBoxProps) => {

  const IS_LEFT = title === "My History of Activities"

  const { data: playerHistory, fetchNextPage } = useFetchHistory("todos")
  

  console.log("playerHistory", playerHistory)

  return (
    <StyledBox
      as="div"
      sx={{
        // marginLeft: "none",
        // marginRight: "none",
        // marginBottom: "1rem",
        "@media(min-width: 992px)":{
          marginLeft: IS_LEFT ? "none" : "0.5rem",
          marginRight: IS_LEFT ? "0.5rem" : "none",
        }
      }}
      padding="0 0 1rem 0"
      headingMB="none"
    >
      <Heading as="h6" sx={{
        fontSize: "1.275rem",
        width: "100%",
        padding: "1rem",
      }} >
        {title}
      </Heading>
      <Box
        overflowY="scroll"
        scrollPadding="2rem"
        sx={{
          height: "360px",
          width: "100%",
          padding: "0 0.5rem",
          "&::-webkit-scrollbar": {
            width: "0.4rem",
            height: "0.4rem",
          },
          "&::-webkit-scrollbar-track": {
            bg: "transparent",
          },
          "&::-webkit-scrollbar-thumb": {
            bg: "#b8b8b8",
            borderRadius: "1.4rem",
          },
          "&::-webkit-scrollbar-thumb:hover": {
            bg: "#929292",
          },
          "@media(min-width: 550px)":{
            maxH: "267px",
          },
          "@media(min-width: 992px) and (max-width: 1140px)":{
            maxH: "310px",
          }
        }}
      >
          {/* {playerHistory && playerHistory?.map((historyItem: HistoryMessageProps) => (
            <HistoryMessage key={historyItem.id} {...historyItem}/>
          ))} */}
          {playerHistory && playerHistory?.map((value: TQueryFnData, index: number, array: TQueryFnData[]) => 
            <Box key={index}>
              {array.map((historyItem: HistoryMessageProps) =>
                <HistoryMessage key={historyItem.id} {...historyItem}/>
              )}
            </Box>

          )}
          <DefaultButton onClick={fetchNextPage}>Load more...</DefaultButton>
      </Box>
      
    </StyledBox>
  )
}

export default HistoryBox