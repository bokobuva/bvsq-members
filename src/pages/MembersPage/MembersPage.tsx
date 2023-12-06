// import { useEffect, useState } from "react"
// import { AxiosResponse } from "axios"
import StyledBox from "../../components/Shared/StyledBox/StyledBox"
import { Heading } from "@chakra-ui/react"
// import { MemberProps } from "../../utils/types"
import { Members } from "../../mock/dummyData"
import TeamMembers from "./TeamMembers"
import { useFetchAllMemebers } from "../../hooks/hooks"

const MembersPage = () => {
  
  const  { dataArr } = useFetchAllMemebers(Members)

  return (
    <>
      <StyledBox
        as='section'
      >
        <Heading size='lg'>
          BVSQ Members
        </Heading>
      </StyledBox>
      {
        <>
          <TeamMembers 
            membersList={dataArr}
            teamName="Vipera"
          />
          <TeamMembers 
            membersList={dataArr}
            teamName="Ammodytes"
          />
        </>
      }
    </>
  )
}

export default MembersPage