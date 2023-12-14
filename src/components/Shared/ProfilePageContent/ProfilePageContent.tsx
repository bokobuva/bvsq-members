import MemberInfoSection from "../MemberInfoSection/MemberInfoSection";
import { IsMyProfileProps } from "../../../utils/types";
// import Overview from './OverView'
import { Flex, Heading, Box, Text, SimpleGrid } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import TierBox from "./TierBox";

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
        <Text as="span" fontStyle="italic">
          *A tier is unlocked once all the fields in the current one are filled!
        </Text>
        <Text>TIER I</Text>
        <SimpleGrid
          columns={{ base: 2, sm: 3, md: 3, lg: 4, xl: 5 }}
          spacing={{ base: 2, sm: 4 }}
          mb="1rem"
        >
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
        </SimpleGrid>
        <Text>TIER II</Text>
        <SimpleGrid
          columns={{ base: 1, sm: 3, md: 3, lg: 4, xl: 5 }}
          spacing={4}
          mb="1rem"
        >
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
        </SimpleGrid>
        <Text>TIER III</Text>
        <SimpleGrid
          columns={{ base: 1, sm: 3, md: 3, lg: 4, xl: 5 }}
          spacing={4}
        >
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
          <TierBox />
        </SimpleGrid>
      </StyledBox>
    </>
  );
};

export default ProfilePageContent;
