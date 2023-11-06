import { Box } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react'
import AvatarImage from "../../../static/avatar.jpg"

const STYLES = {
  profileImageWrapperBW: {
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    overflow: "hidden",
    "& img":{
      verticalAlign: "middle",
      filter: "grayscale(200%) brightness(60%)",
      display: "block",
      width: "100%"
    },
    "@media(min-width: 769px)":{
      width: "200px",
      height: "200px",
    }
  },
  profileImageWrapperColor: {
    width: "160px",
    height: "160px",
    borderRadius: "50%",
    overflow: "hidden",
    "& img":{
      verticalAlign: "middle",
      display: "block",
      width: "100%"
    },
    "@media(min-width: 769px)":{
      width: "200px",
      height: "200px",
    }
  },
}

interface ProfileImageProps {
  image: string | null
}

const ProfileImage = ( { image }: ProfileImageProps) => {
  return (
    <Box w="-moz-fit-content" margin={{base: "0 auto 1rem auto", lg: "0"}}> 
      <Box sx={image ? STYLES.profileImageWrapperColor : STYLES.profileImageWrapperBW}>
        <Image 
          width={250}
          height={250}
          src={image || AvatarImage}
          alt="Player's profile image"
        />
      </Box>
    </Box>
  )
}

export default ProfileImage