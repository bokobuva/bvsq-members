import { Box, Text, SimpleGrid, Flex, Heading, Grid, GridItem, Progress } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react';
import ProtectedPageSection from '../ProtectedPageSection/ProtectedPageSection';
import Logo2 from "../../../public/static/logo.png"
import DefaultButton from '../DefaultButton/DefaultButton';
import ProfileImage from '../ProfileImage/ProfileImage';
import { ProfilePageProps } from '../../ProfilePage/ProfilePage';

const generateStyles = () => ({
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
    border: "1px solid #7A7A7A",
    "& div[role='progressbar']":{
      backgroundColor: "#7A7A7A"
    }
  }
})

export const USER = {
  email : "username_1@email.com",
  emailVerified: null,
  id: "clmgpef4e000cv2zopx3d78ij",
  image: null,
  name: "User",
  password: "$2b$10$VFRVTQb0riCuECOx7dC4RuxGu45W8NRZVeXt11AHP9QU5YSR.24Ua",
  role:"user",
  dateJoined: null,
  gamesPlayed: null,
  teamName: null,
  teamEmblem: null,
  level: null,
  experience: null,
}

const MemberInfoSection = ({ isMyprofile }: ProfilePageProps) => {
  const STYLES = generateStyles()

  return (
    <>
      <ProtectedPageSection>
        <Flex direction={{base: "column", lg: "row"}} alignItems="flex-end" pb="1rem" mb="1rem">

          {/* profile picture*/}
          <ProfileImage image={USER.image}/>

          <Box w="100%" pl={{base: 0, lg: "2rem"}}>
            <SimpleGrid columns={{base: 1, sm: 1, md:1, lg: 1}} spacing={4} sx={STYLES.simpleGridStyles}>

              {/* player's basic info*/}
              <Box sx={STYLES.dataBoxStyles} w="-moz-fit-content"> 
                <Heading variant="h2">
                  {USER.name}
                </Heading>
                <Flex direction={{base: "column", sm: "row",  md: "row"}} >
                  <Text as="p">
                    <Text as="span" mr="0.5rem">
                      Joined at: 
                    </Text>
                    {USER.dateJoined ?? new Date().toLocaleDateString()} 
                  </Text>
                </Flex>
              </Box>

              {/* player's achivements within their team*/}
              <Box sx={STYLES.teamInfoStyles} maxH="200px">
                <Grid 
                  height="100%"
                  templateRows={{base:'repeat(3, 1fr)', sm: 'repeat(2, 1fr)', md: 'repeat(1, 1fr)'}} 
                  templateColumns='repeat(8, 1fr)'
                  gap={{base: 2, sm: 1, lg: 0}}
                  p="0.5rem"
                  pr={{base: "initial", lg: "1.5rem"}}
                >
                  <GridItem colSpan={{base: 8, lg: 4, xl: 3}} 
                    display="flex" 
                    justifyContent="space-around"
                    alignItems="center"
                    borderBottom={{base: "1px solid #7A7A7A", lg: "none"}}
                    rowSpan={2}
                    px="0.5rem"
                  >
                    <Box textAlign="center">
                      <Text as="p">
                        {USER.gamesPlayed ?? 0} 
                      </Text>
                      <Text as="span" mr="0.5rem">
                          Games played 
                        </Text>
                    </Box>
                    <Box  sx={{
                      textAlign:"center",
                      "& img":{margin: "0 auto"}
                    }}>
                    <Text as="p" display="inline-block" >
                      {USER.teamName ?? "Alpha company"}
                    </Text>
                      <Image 
                        width={50}
                        height={50}
                        src={USER.teamEmblem ?? Logo2} 
                        alt="Teams' emblem"
                      />
                    </Box>
                  </GridItem>
                  <GridItem colSpan={{base: 8, lg: 4, xl: 5}} 
                    py="0.5rem" 
                    display="flex" 
                    alignItems="center"
                    px={{base: "0.5rem", lg: "1rem"}}
                  >
                    <Box height="4rem" w="100%" >
                      <Flex justify="space-between" w="100%" mb="1rem">
                        <Text as="p">
                          <Text as="span" mr="0.5rem">
                            Lvl: 
                          </Text>
                          {USER.level ?? 0}
                        </Text>
                        <Text as="p">
                          <Text as="span" mr="0.5rem">
                            Exp: 
                          </Text>
                          {USER.experience ?? 0}
                        </Text>
                      </Flex>
                      <Progress borderRadius="0.25rem" colorScheme="main.customGrey" height="0.5rem" value={USER.level ?? 70}/>
                    </Box>
                  </GridItem>
                </Grid>
              </Box>
            </SimpleGrid>
          </Box>
        </Flex>
        {isMyprofile && <SimpleGrid columns={{base:1, sm: 2}} spacing={2} maxWidth="400px" ml="auto">
          <DefaultButton bg='main.armyGreen'>REQUEST XP</DefaultButton>
          <DefaultButton bg='orange.600'>REQUEST PROMOTION</DefaultButton>
        </SimpleGrid>}
      </ProtectedPageSection>
    </>
  )
}

export default MemberInfoSection