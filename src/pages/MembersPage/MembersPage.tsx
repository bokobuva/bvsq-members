import { useEffect, useState, useRef, LegacyRef } from "react"
import { AxiosResponse } from "axios"
import ProtectedPageSection from "../../components/Shared/ProtectedPageSection/ProtectedPageSection"
import { Box, Heading, SimpleGrid, Grid, GridItem } from "@chakra-ui/react"
import { MemberProps } from "../../utils/types"
import { Members } from "../../mock/dummyData"
import MemberCard from "./MemberCard"

const MembersPage = () => {

  const [membersData, setMembersData] = useState<MemberProps[]>([]) 

  const handleFetchMembersData = async (data: MemberProps[]): Promise<void> => {
    const response: AxiosResponse<MemberProps[] | any> = await data;
    setMembersData([...response])
  };
  useEffect(() => {
    handleFetchMembersData(Members)
  }, [])

  return (
    <>
      <ProtectedPageSection
        sx={{
          marginBottom: "2rem"
        }}
        
      >
        <Box py="4">
          <Heading size='lg'>
            BVSQ Members
          </Heading>
        </Box>
      </ProtectedPageSection>
      <SimpleGrid columns={{base: 1, sm:2, md:3, lg: 3, xl: 4}} spacing={4}>
        {membersData.map(member => 
          <MemberCard key={member.id} {...member}/>
        )}
      </SimpleGrid>
    </>
  )
}

export default MembersPage