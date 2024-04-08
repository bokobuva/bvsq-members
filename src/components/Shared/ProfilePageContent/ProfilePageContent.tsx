import { useContext } from "react";
import MemberInfoSection from "../MemberInfoSection/MemberInfoSection";
import { IsMyProfileProps } from "../../../utils/types";
import { Flex, Heading, Text } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import Tier from "./Tier";
import HistoryBox from "./HistoryBox";
import { Context } from "../../../context/ContextProvider";


const ProfilePageContent = (props: IsMyProfileProps) => {
  const { session } = useContext(Context)
  const { pending_requests } = session
  const experiencePromotionMessage =  pending_requests.experience && pending_requests.promotion ? "both experience and promotion":
                                      pending_requests.experience && !pending_requests.promotion ? "experience" :
                                      "promotion"
                                      
  return (
    <>
      {/* first section in a profile page */}
      <MemberInfoSection {...props} />
      {(pending_requests.experience || pending_requests.promotion ) && props.isMyProfile &&
        <StyledBox 
          as="section" 
          sx={{
            borderLeft: "1px solid orange"
          }}
        >
          <Text fontStyle="italic">
            You have a pending request for {experiencePromotionMessage}
          </Text>
        </StyledBox>   
      }
      {/* all the history and tier related data of the profile page*/}
      <Flex
        width="100%"
        flexDirection={{ base: "column", lg: "row" }}
        as="section"
        mb={{ base: "1rem", lg: 0 }}
      >
        {/* history data */}
        <HistoryBox
          title={props.isMyProfile ? "My History of Activities" : `${props.name}'s History of Activities`}
          api="history"
          id={props.id}
        />
        <HistoryBox
          title="Club's History of Activities"
          api="club-history"
          id={props.id}
        />
      </Flex>

      {/* tiers */}
      <StyledBox as="section">
        <Heading as="h6" fontSize="1.275rem">
          Gear
        </Heading>
        <Tier userId={props.id} isMyProfile={props.isMyProfile} name={props.name}/>
      </StyledBox>
    </>
  );
};

export default ProfilePageContent;
