import MemberInfoSection from "../MemberInfoSection/MemberInfoSection";
import { IsMyProfileProps } from "../../../utils/types";
import { Flex, Heading, Box } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import Tier from "./Tier";

const ProfilePageContent = (props: IsMyProfileProps) => {

  return (
    <>
      {/* first section in a profile page */}
      <MemberInfoSection {...props} />

      {/* all the history and tier related data of the profile page*/}
      <Flex
        width="100%"
        flexDirection={{ base: "column", md: "row" }}
        as="section"
        mb={{ base: "1rem", lg: 0 }}
      >
        {/* history data */}
        <StyledBox
          as="div"
          sx={{
            marginRight: 0,
            minH: "300px",
            "@media(min-width: 769px)": {
              marginRight: "0.5rem",
            },
          }}
        >
          <Heading as="h6" fontSize="1.275rem">
            History of Activities
          </Heading>
        </StyledBox>
        <StyledBox
          as="div"
          sx={{
            marginLeft: 0,
            minH: "300px",
            "@media(min-width: 769px)": {
              marginLeft: "0.5rem",
            },
          }}
        >
          <Box />
        </StyledBox>

      {/* tiers */}
      </Flex>
      <StyledBox as="section">
        <Heading as="h6" fontSize="1.275rem">
          Gear
        </Heading>
        <Tier userId={props.id} isMyProfile={props.isMyProfile}/>
        {/* <Tier {...props}/> */}
      </StyledBox>
    </>
  );
};

export default ProfilePageContent;
