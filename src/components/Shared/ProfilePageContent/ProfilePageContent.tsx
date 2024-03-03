import MemberInfoSection from "../MemberInfoSection/MemberInfoSection";
import { IsMyProfileProps } from "../../../utils/types";
import { Flex, Heading } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import Tier from "./Tier";
import HistoryBox from "./HistoryBox";

const ProfilePageContent = (props: IsMyProfileProps) => {

  return (
    <>
      {/* first section in a profile page */}
      <MemberInfoSection {...props} />

      {/* all the history and tier related data of the profile page*/}
      <Flex
        width="100%"
        flexDirection={{ base: "column", lg: "row" }}
        as="section"
        mb={{ base: "1rem", lg: 0 }}
      >
        {/* history data */}
        <HistoryBox
          title="My History of Activities"
        />
        {/* <HistoryBox
          title="Club's History of Activities"
          // history={clubHistory}
        /> */}
      </Flex>

      {/* tiers */}
      <StyledBox as="section">
        <Heading as="h6" fontSize="1.275rem">
          Gear
        </Heading>
        <Tier userId={props.id} isMyProfile={props.isMyProfile} />
      </StyledBox>
    </>
  );
};

export default ProfilePageContent;
