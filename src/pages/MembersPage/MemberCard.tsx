// import React from 'react'
import { Heading, Text, Flex, Box, Image } from '@chakra-ui/react'
import Logo from "../../static/logo.png"
import ProfileImage from '../../components/Shared/ProfileImage/ProfileImage'
import { MemberProps } from '../../utils/types'
import ProtectedPageSection from '../../components/Shared/ProtectedPageSection/ProtectedPageSection'

const MemberCard = (props: MemberProps) => {

  return (
    <ProtectedPageSection
      sx={{
        // textAlign: "center",
        transition: "transform 0.3s ease-in-out",
        _hover :{
          cursor: "pointer",
          transform: "scale(1.02)"
        }
      }}
      isLink
      to={`/auth/members/${props.name}`}
    >

      {/* profile picture*/}
      <ProfileImage image={props.image} fromMembers={true}/>

        {/* player's basic info*/}
      <Heading
        as='h6'
        fontSize="1.5rem"
        mt="1rem"
      >
        {props.name}
      </Heading>

      <Text as="span" mr="0.5rem">
        {props.role}
      </Text>
      <Text as="p">
        <Text as="span" mr="0.5rem">
          Joined at: 
        </Text>
        {props.dateJoined ?? new Date().toLocaleDateString()} 
      </Text>
      <Flex justifyContent="space-between" alignItems="center">
        <Box maxWidth="60%">
          <Text as="p">
            <Text as="span" mr="0.5rem">
              Games: 
            </Text>
            {props.gamesPlayed ?? 0} 
          </Text>
          <Text as="p">
            <Text as="span" mr="0.5rem">
              Level: 
            </Text>
            {props.level ?? 0} 
          </Text>
          <Text as="p">
            <Text as="span" mr="0.5rem">
              XP: 
            </Text>
            {props.experience ?? 0} 
          </Text>
        </Box>
        <Box w="-webkit-fit-content" sx={{

        }}>
          <Image
            htmlWidth="60px"
            htmlHeight="60px"
            src={props.teamEmblem ?? Logo}
            alt={`Team ${props.teamName} emblem`}
          />
        </Box>
      </Flex>
    </ProtectedPageSection>
  )
}

export default MemberCard