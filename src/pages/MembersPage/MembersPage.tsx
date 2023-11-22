import { useEffect, useState } from "react"
import { AxiosResponse } from "axios"
import StyledBox from "../../components/Shared/StyledBox/StyledBox"
import { Heading } from "@chakra-ui/react"
import { MemberProps } from "../../utils/types"
import { Members } from "../../mock/dummyData"
import TeamMembers from "./TeamMembers"

const MembersPage = () => {
  const [membersData, setMembersData] = useState<MemberProps[]>([]) 

  const handleFetchMembersData = async (data: MemberProps[] | any): Promise<void> => {
    const response: AxiosResponse<MemberProps[] | any> = await data;
    setMembersData([...response])
  };

  useEffect(() => {
    handleFetchMembersData(Members)
  }, [])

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
            membersList={membersData}
            teamName="Vipera"
          />
          <TeamMembers 
            membersList={membersData}
            teamName="Ammodytes"
          />
        </>
      }
    </>
  )
}

export default MembersPage