import { useEffect, useState } from "react"
import { AxiosResponse } from "axios"
import ProtectedPageSection from "../../components/Shared/ProtectedPageSection/ProtectedPageSection"
import { Box, Heading, SimpleGrid } from "@chakra-ui/react"
import { MemberProps } from "../../utils/types"
import { Members } from "../../mock/dummyData"
import MemberCard from "./MemberCard"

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
      <ProtectedPageSection
        sx={{
          marginBottom: "0.5rem"
        }}
      >
        <Box py="4">
          <Heading size='md'>
            Team Vipera
          </Heading>
        </Box>
      </ProtectedPageSection>
      
      <SimpleGrid columns={{base: 1, sm:2, md:2, lg: 3, xl: 4}} spacing={4} mb="1.5rem" px="1rem">
        {membersData.map(member => 
          <MemberCard key={member.id} {...member}/>
        )}
      </SimpleGrid>

      
      <ProtectedPageSection
        sx={{
          marginBottom: "0.5rem"
        }}
      >
        <Box py="4">
          <Heading size='md'>
            Team Ammodytes
          </Heading>
        </Box>
      </ProtectedPageSection>
      
      <SimpleGrid columns={{base: 1, sm:2, md:2, lg: 3, xl: 4}} spacing={4} px="1rem">
        {membersData.map(member => 
          <MemberCard key={member.id} {...member}/>
        )}
      </SimpleGrid>
    </>
  )
}

export default MembersPage