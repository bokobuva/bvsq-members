import {
  Box,
  Text,
  SimpleGrid,
  Flex,
  Heading,
  Grid,
  GridItem,
  Progress,
  useTheme,
  Icon,
  WithCSSVar,
  useDisclosure
} from "@chakra-ui/react";
import { Image } from "@chakra-ui/react";
import StyledBox from "../StyledBox/StyledBox";
import Logo from "../../../static/logo.png";
import DefaultButton from "../DefaultButton/DefaultButton";
import ProfileImage from "../ProfileImage/ProfileImage";
import { IsMyProfileProps, MemberProps } from "../../../utils/types";
import { PromotionIcon, ExperienceIcon } from "../../../utils/icons";
import { Dict } from '@chakra-ui/utils';
import ExperienceModal from "./Modals/ExperienceModal";
import PromotionModal from "./Modals/PromotionModal";
import { useQuery } from "@tanstack/react-query";
import axios from "axios";

const generateStyles = (theme: WithCSSVar<Dict>) => ({
  simpleGridStyles: {
    width: "100%",
  },
  dataBoxStyles: {
    padding: "0.5rem",
    borderRadius: "0.5rem",
    overflow: "hidden",
    "@media(min-width: 480px)": {
      "& p:not(:last-of-type)": {
        marginRight: "0.5rem",
      },
    },
    "@media(min-width: 769px)": {
      minHeight: "100%",
      "& p:not(:last-of-type)": {
        marginRight: "1rem",
      },
    },
  },
  teamInfoStyles: {
    borderRadius: "0.5rem",
    border: `1px solid ${theme.colors.main.customGrey}`,
    "& div[role='progressbar']": {
      backgroundColor: `${theme.colors.main.customGrey}`,
    },
  },
});

const MemberInfoSection = (props: IsMyProfileProps) => {
  const theme = useTheme();
  const STYLES = generateStyles(theme);


  const { isOpen: isOpenExperienceDialog, onOpen: openExperienceDialog, onClose: closeExperienceDialog } = useDisclosure()
  const { isOpen: isOpenPromotionDialog, onOpen: openPromotionDialog, onClose: closePromotionDialog } = useDisclosure()

  const {data: member, error, isLoading} = useQuery<MemberProps, Error>({ 
    queryKey: ["member", props.id], 
    queryFn: () =>
      axios.get<IsMyProfileProps>(`/api/members/${props.id}`).then((res) => res.data),
  });

  const DATE_JOINED = new Date(member?.dateJoined)
  const DATE_JOINED_MONTH = DATE_JOINED.getMonth() + 1
  const DATE_JOINED_MONTH_VALUE = DATE_JOINED_MONTH === 12 ?  1 : DATE_JOINED_MONTH

  return (
    <>
      <StyledBox as="section">
        <Flex
          direction={{ base: "column", lg: "row" }}
          alignItems="flex-end"
          pb="1rem"
        >
          {/* profile picture*/}
          <ProfileImage image={member?.image} fromMembers={false} />
          <SimpleGrid
            columns={{ base: 1, sm: 1, md: 1, lg: 1 }}
            spacing={4}
            sx={STYLES.simpleGridStyles}
            pl={{ base: 0, lg: "2.5rem", xl: "4rem" }}
            flexGrow={0}
          >
            {/* player's basic info*/}
            <Box
              sx={STYLES.dataBoxStyles}
              as={Flex}
              alignItems={{ base: "flex-start", sm: "flex-end" }}
              w="100%"
              flexDirection={{ base: "column", sm: "row" }}
            >
              <Heading variant="h2">{member?.name}</Heading>
              <Text as="p" ml={{ base: "0", sm: "1.5rem" }}>
                <Text as="span" mr="0.5rem">
                  Joined on:
                </Text>
                {`${DATE_JOINED.getDate()}.${DATE_JOINED_MONTH_VALUE}.${DATE_JOINED.getFullYear()}`}
              </Text>
            </Box>

            {/* player's achivements within their team*/}
            <Grid
              height="100%"
              templateRows={{
                base: "repeat(3, 1fr)",
                sm: "repeat(2, 1fr)",
                md: "repeat(1, 1fr)",
              }}
              templateColumns="repeat(8, 1fr)"
              gap={{ base: 2, sm: 1, lg: 0 }}
              p="0.5rem"
              sx={STYLES.teamInfoStyles}
              maxH={{ base: "200px", lg: "100px" }}
            >
              <GridItem
                colSpan={{ base: 8, lg: 4, xl: 3 }}
                display="flex"
                justifyContent="space-around"
                alignItems="center"
                borderBottom={{ base: "1px solid #7A7A7A", lg: "none" }}
                rowSpan={2}
                width={{ base: "calc(100% - 1rem)", lg: "100%" }}
                margin="0 auto"
              >
                <Text as="p" textAlign="center" px="0.15rem">
                  {member?.gamesPlayed}
                  <Text as="span" display="block">
                    Games played
                  </Text>
                </Text>
                <Box
                  sx={{
                    textAlign: "center",
                    padding: "1rem 0",
                    "& img": { margin: "0 auto" },
                    "@media(min-width: 992px) and (max-width: 1012px)":{
                      padding: "0.25rem 0"
                    }
                  }}
                >
                  <Text as="p" display="inline-block">
                    {member?.rank ?? "Alpha company"}
                  </Text>
                  <Image
                    htmlWidth={50}
                    htmlHeight={50}
                    src={member?.rankEmblem ?? Logo}
                    alt="Teams' emblem"
                  />
                </Box>
              </GridItem>
              <GridItem
                colSpan={{ base: 8, lg: 4, xl: 5 }}
                py="0.5rem"
                display="flex"
                flexDirection="column-reverse"
                justifyContent="center"
                px={{ base: "0.5rem", lg: "2rem" }}
              >
                <Progress
                  borderRadius="0.25rem"
                  height="0.5rem"
                  value={member?.level}
                  width="100%"
                  display="block"
                />
                <Flex justify="space-between" w="100%" mb="1rem">
                  <Text as="p">
                    <Text as="span" mr="0.5rem">
                      Lvl:
                    </Text>
                    {member?.level}
                  </Text>
                  <Text as="p">
                    <Text as="span" mr="0.5rem">
                      Exp:
                    </Text>
                    {member?.experience}
                  </Text>
                </Flex>
              </GridItem>
            </Grid>
          </SimpleGrid>
        </Flex>
        <Flex
          flexDirection={{ base: "column-reverse", lg: "row" }}
          justifyContent={{
            base: "center",
            lg: props.isMyProfile ? "space-between" : "flex-end",
          }}
          alignItems="center"
        >
          {props.isMyProfile && (
            <SimpleGrid
              columns={{ base: 1, sm: 2 }}
              spacing={2}
              ml={{ base: 0, lg: "auto" }}
              paddingBottom="0"
            >
              <DefaultButton 
                onClick={openExperienceDialog}
                sx={{
                  backgroundColor: "main.armyGreen",
                  "&:hover": {
                    backgroundColor: "main.armyGreenLight",
                    "& p":{
                      color: "black"
                    }
                  },
                  "& p": {
                    color: "gray.800"
                  },
                  "& svg": {
                    color: "yellow"
                  }
                }}>
                  <Text as="p" display="inline" mr="0.25rem" >
                    REQUEST XP
                  </Text>
                  <Icon as={ExperienceIcon} />
              </DefaultButton>
              <DefaultButton 
                onClick={openPromotionDialog}
                sx={{
                backgroundColor: "orange.600",
                "&:hover": {
                  backgroundColor: "orange.800",
                  "& p":{
                    color: "black"
                  }
                },
                "& p": {
                  color: "gray.800"
                },
                "& svg": {
                  color: "yellow"
                }
                
              }}> 
                <Text as="p" display="inline" mr="0.25rem" >
                  REQUEST PROMOTION
                </Text>
                <Icon as={PromotionIcon} />
              </DefaultButton>
            </SimpleGrid>
          )}
        </Flex>
      </StyledBox>
      {isOpenExperienceDialog &&
        <ExperienceModal
          isOpen={isOpenExperienceDialog}
          onClose={closeExperienceDialog}
        />
      }
      {isOpenPromotionDialog &&
        <PromotionModal
          isOpen={isOpenPromotionDialog}
          onClose={closePromotionDialog}
        />
      }
    </>
  );
};

export default MemberInfoSection;
