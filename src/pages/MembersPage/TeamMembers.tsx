import { Heading, SimpleGrid } from "@chakra-ui/react";
import MemberCard from "./MemberCard";
import StyledBox from "../../components/Shared/StyledBox/StyledBox";
import { MemberProps } from "../../utils/types";

interface TeamMembersProps {
  membersList: MemberProps[];
  teamName: string;
}

const TeamMembers = ({ membersList, teamName }: TeamMembersProps) => {
  return (
    <>
      <StyledBox as="div">
        <Heading size="md">{`Team ${teamName}`}</Heading>
      </StyledBox>

      <SimpleGrid
        columns={{ base: 1, sm: 2, md: 2, lg: 3, xl: 4 }}
        spacing={4}
        px="1rem"
        marginBottom="1.5rem"
      >
        {membersList.map((member) => (
          <MemberCard key={member.id} {...member} />
        ))}
      </SimpleGrid>
    </>
  );
};

export default TeamMembers;
