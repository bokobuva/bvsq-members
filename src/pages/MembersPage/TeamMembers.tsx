import { Heading, SimpleGrid, Box } from '@chakra-ui/react'
import MemberCard from './MemberCard'
import ProtectedPageSection from '../../components/Shared/ProtectedPageSection/ProtectedPageSection'
import { MemberProps } from '../../utils/types'

interface TeamMembersProps {
  membersList : MemberProps[]
  teamName: string
}

const TeamMembers = ({ membersList, teamName}: TeamMembersProps ) => {

  return (
    <>
      <ProtectedPageSection
        sx={{
          marginBottom: "0.5rem"
        }}
      >
        <Box py="4">
          <Heading size='md'>
            {`Team ${teamName}`}
          </Heading>
        </Box>
      </ProtectedPageSection>
      
      <SimpleGrid 
        columns={{base: 1, sm:2, md:2, lg: 3, xl: 4}} 
        spacing={4} 
        px="1rem"
        marginBottom="1.5rem"
      >
        {membersList.map(member => 
          <MemberCard key={member.id} {...member}/>
        )}
      </SimpleGrid>
    </>
  )
}

export default TeamMembers