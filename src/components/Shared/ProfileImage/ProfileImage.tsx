import { Box } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react'
import AvatarImage from "../../../static/avatar.jpg"

interface ProfileImageProps {
  image: string | null | undefined
  fromMembers: boolean
}

const ProfileImage = ( { image, fromMembers }: ProfileImageProps) => {

  const STYLES = {
    mainStyles: {
      width: fromMembers ? "150px" : "160px",
      height: fromMembers ? "150px" : "160px",
      borderRadius: "50%",
      overflow: "hidden",
      "& img":{
        verticalAlign: "middle",
        filter: image ? "none" : "grayscale(200%) brightness(60%)",
        display: "block",
        width: "100%"
      },
      "@media(min-width: 769px)":{
        width: fromMembers ? "150px" : "200px",
        height: fromMembers ? "150px" : "200px",
      }
    },
  }

  return (
    <Box w="-moz-fit-content" margin={{base: "0 auto 1rem auto", lg: "0"}}> 
      <Box sx={STYLES.mainStyles}>
        <Image 
          width={fromMembers ? 225 : 250}
          height={fromMembers ? 225 : 250}
          src={image || AvatarImage}
          alt="Player's profile image"
        />
      </Box>
    </Box>
  )
}

export default ProfileImage