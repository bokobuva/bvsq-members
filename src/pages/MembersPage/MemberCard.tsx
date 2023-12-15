import { useContext } from 'react'
import { Context } from '../../context/ContextProvider'
import { Heading, Text, Flex, Box, Image } from '@chakra-ui/react'
import Logo from "../../static/logo.png"
import ProfileImage from '../../components/Shared/ProfileImage/ProfileImage'
import { MemberProps } from '../../utils/types'
import StyledBox from '../../components/Shared/StyledBox/StyledBox'

const STYLES = {
  mainCardWrapper :{
    transition: "transform 0.3s ease-in-out",
    padding: "1rem 1rem 0 1rem",
    maxWidth: "300px",
    "&:hover" :{
      cursor: "pointer",
      transform: "scale(1.02)"
    },
  }
}


const MemberCard = (props: MemberProps) => {

  const { loggedUser } = useContext(Context)

  return (
    <StyledBox
      sx={STYLES.mainCardWrapper}
      as='link'
      to={loggedUser.id === props.id ? "/auth/my-profile" : `/auth/members/${props.id}`}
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

      <Text as="span">
        {props.role}
      </Text>
      <Text as="p">
        <Text as="span" mr="0.5rem">
          Joined at: 
        </Text>
        {props.dateJoined ?? new Date().toLocaleDateString()} 
      </Text>
      <Flex 
        justifyContent="space-between" 
        alignItems="center" 
        sx={{
          paddingInlineStart: "0",
          paddingInlineEnd: "0"
        }}>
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
        <Box w="-webkit-fit-content">
          <Image
            htmlWidth="60px"
            htmlHeight="60px"
            src={props.teamEmblem ?? Logo}
            alt={`Team ${props.teamName} emblem`}
          />
        </Box>
      </Flex>
    </StyledBox>
  )
}

export default MemberCard