import { Box, Text, SimpleGrid, Flex, Heading, Grid, GridItem, Progress, useTheme } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react';
import ProtectedPageSection from '../ProtectedPageSection/ProtectedPageSection';
import Logo from "../../../static/logo.png"
import DefaultButton from '../DefaultButton/DefaultButton';
import ProfileImage from '../ProfileImage/ProfileImage';
import TabsContainer from '../ProfilePageTabs/TabsContainer';
import { MemberInfoSectionProps } from '../../../utils/types';

const generateStyles = (theme: object) => ({
  simpleGridStyles: {
    width: "100%"
  },
  dataBoxStyles: {
    padding: "0.5rem",
    borderRadius: "0.5rem",
    overflow: "hidden",
    "@media(min-width: 480px)":{
      "& p:not(:last-of-type)":{
        marginRight: "0.5rem"
      },
    },
    "@media(min-width: 769px)":{
      minHeight: "100%",
      "& p:not(:last-of-type)":{
        marginRight: "1rem"
      },
    }
  },
  teamInfoStyles: {
    borderRadius: "0.5rem",
    border: `1px solid ${theme.colors.main.customGrey}`,
    "& div[role='progressbar']":{
      backgroundColor: `${theme.colors.main.customGrey}`
    }
  },

})


const MemberInfoSection = ({ isMyProfile, user, handleChangeTabIndex}: MemberInfoSectionProps) => {

  const theme = useTheme()
  const STYLES = generateStyles(theme)

  return (
    <ProtectedPageSection>
      <Flex 
        direction={{base: "column", lg: "row"}} 
        alignItems="flex-end" 
        pb="1rem"
      >

        {/* profile picture*/}
        <ProfileImage image={user?.image} fromMembers={false}/>
        <SimpleGrid 
          columns={{base: 1, sm: 1, md:1, lg: 1}} 
          spacing={4} 
          sx={STYLES.simpleGridStyles}
          pl={{base: 0, lg: "4rem"}}
          flexGrow={0}
        >

          {/* player's basic info*/}
          <Box 
            sx={STYLES.dataBoxStyles}
            as={Flex}
            alignItems={{base: "flex-start", sm: "flex-end"}}
            w="100%"
            flexDirection={{base: "column", sm: "row"}}
          > 
            <Heading variant="h2">
              {user?.name}
            </Heading>
            <Text as="p" ml={{base: "0", sm: "1.5rem"}}>
              <Text as="span" mr="0.5rem">
                Joined at: 
              </Text>
              {user?.dateJoined ?? new Date().toLocaleDateString()} 
            </Text>
          </Box>

          {/* player's achivements within their team*/}
          <Grid 
            height="100%"
            templateRows={{base:'repeat(3, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(1, 1fr)'}} 
            templateColumns='repeat(8, 1fr)'
            gap={{base: 2, sm: 1, lg: 0}}
            p="0.5rem"
            // pr={{base: "0.5rem", lg: "1.5rem"}}
            sx={STYLES.teamInfoStyles} maxH={{base: "200px", lg:"100px"}}
          >
            <GridItem 
              colSpan={{base: 8, lg: 4, xl: 3}} 
              display="flex" 
              justifyContent="space-around"
              alignItems="center"
              borderBottom={{base: "1px solid #7A7A7A", lg: "none"}}
              rowSpan={2}
              width={{base: "calc(100% - 1rem)", lg: "100%"}}
              margin="0 auto"
            >
              <Text as="p" textAlign="center" px="0.15rem">
                {user?.gamesPlayed ?? 0} 
                <Text as="span" display="block" >
                  Games played 
                </Text>
              </Text>
              <Box 
                sx={{
                  textAlign:"center",
                  padding: "1rem 0",
                  "& img":{margin: "0 auto"}
                }}
              >
                <Text as="p" display="inline-block" >
                  {user?.teamName ?? "Alpha company"}
                </Text>
                <Image 
                  htmlWidth={50}
                  htmlHeight={50}
                  src={user?.teamEmblem ?? Logo} 
                  alt="Teams' emblem"
                />
              </Box>
            </GridItem>
            <GridItem 
              colSpan={{base: 8, lg: 4, xl: 5}} 
              py="0.5rem" 
              display="flex"
              flexDirection="column-reverse" 
              justifyContent="center"
              px={{base: "0.5rem", lg: "2rem"}}
            >
              <Progress 
                borderRadius="0.25rem"
                height="0.5rem" 
                value={user?.level ?? 70}
                width="100%"
                display="block"
              />
              <Flex 
                justify="space-between" 
                w="100%" 
                mb="1rem"
              >
                <Text as="p">
                  <Text as="span" mr="0.5rem">
                    Lvl: 
                  </Text>
                  {user?.level ?? 0}
                </Text>
                <Text as="p">
                  <Text as="span" mr="0.5rem">
                    Exp: 
                  </Text>
                  {user?.experience ?? 0}
                </Text>
              </Flex>
            </GridItem>
          </Grid>
        </SimpleGrid>
      </Flex>
      <Flex
        flexDirection={{base: "column-reverse", lg: "row"}}
        justifyContent={{base: "center", lg: isMyProfile ? "space-between" : "flex-end"}}
        alignItems="center"
      >
        <TabsContainer handleChangeTabIndex={handleChangeTabIndex}/>
        {isMyProfile &&
          <SimpleGrid 
            columns={{base:1, sm: 2}} 
            spacing={2} 
            ml={{base: 0, lg: "auto"}} 
            paddingBottom='0'
          >
            <DefaultButton bg='main.armyGreen'>REQUEST XP</DefaultButton>
            <DefaultButton bg='orange.600'>REQUEST PROMOTION</DefaultButton>
          </SimpleGrid>
        }
      </Flex>      
    </ProtectedPageSection>
  )
}

export default MemberInfoSection