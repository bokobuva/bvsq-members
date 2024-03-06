import { useEffect, useState } from "react"
import StyledBox from "../../components/Shared/StyledBox/StyledBox"
import { Heading } from "@chakra-ui/react"
// import { MemberProps } from "../../utils/types"
// import { Members } from "../../mock/dummyData"
import TeamMembers from "./TeamMembers"
// import { useFetchAllMemebers } from "../../hooks/hooks"
import axios from "axios"
import { MemberProps } from "../../utils/types"
import { useQuery } from "@tanstack/react-query"

const MembersPage = () => {
  const [displayMembers, setDisplayMembers] = useState<MemberProps[]>([])
  const [displayRanks, setDisplayRanks] = useState<number[] | any>([])
  // const {data: membersList, error, isLoading} = useQuery<MemberProps[], Error>({ 
  const {data: fetchedMembersList} = useQuery<MemberProps[], Error>({ 
    queryKey: ["members"], 
    queryFn: () =>
      axios.get<MemberProps[]>(`/api/members`).then((res) => res.data),
  });

  useEffect(() => {

    if(fetchedMembersList) {
      setDisplayMembers(fetchedMembersList.slice(1)) // this will be removed because currently there is one user without a rank
      setDisplayRanks([...new Set(fetchedMembersList.slice(1).map(member => member.ranks[0].order))].sort((a, b) => b - a)) // mapping the ranks order in descending fashion
    }

  }, [fetchedMembersList])


  return (
    <>
      <StyledBox
        as='section'
      >
        <Heading size='lg'>
          BVSQ Members
        </Heading>
      </StyledBox>
      {displayRanks.map((rank:number) => {
        const teamMembers = displayMembers.filter(member => member.ranks[0].order === rank).sort((a, b) => b.experience - a.experience )
        return (
          <TeamMembers
            key={rank}
            membersList={teamMembers}
            teamName={teamMembers[0].ranks[0].name}
          />
        )
      }
        
      )}
    </>
  )
}

export default MembersPage