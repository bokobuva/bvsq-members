import StyledBox from "../../components/Shared/StyledBox/StyledBox";
import { Heading } from "@chakra-ui/react";
import TeamMembers from "./TeamMembers";
import axios from "axios";
import { MemberProps } from "../../utils/types";
import { useQuery } from "@tanstack/react-query";

const MembersPage = () => {
  const { data: membersList } = useQuery<MemberProps[], Error>({
    queryKey: ["members"],
    queryFn: () =>
      axios.get<MemberProps[]>(`/api/members`).then((res) => res.data),
  });

  return (
    <>
      <StyledBox as="section">
        <Heading size="lg">BVSQ Members</Heading>
      </StyledBox>
      {membersList && (
        <TeamMembers membersList={membersList} teamName="Vipera" />
      )}
    </>
  );
};

export default MembersPage;
