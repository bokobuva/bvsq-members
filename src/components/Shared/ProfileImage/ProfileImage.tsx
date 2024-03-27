import { Box } from '@chakra-ui/react'
import { Image } from '@chakra-ui/react'
import AvatarImage from "../../../static/avatar.jpg"

interface ProfileImageProps {
  image: string | null
  fromMembers: boolean,
}

const ProfileImage = ( { image, fromMembers }: ProfileImageProps) => {

  const renderImage = image ? `/cdn/${image}` : AvatarImage

  const STYLES = {
    mainStyles: {
      width: fromMembers ? "150px" : "160px",
      height: fromMembers ? "150px" : "160px",
      borderRadius: "50%",
      overflow: "hidden",
      margin: "0 auto",
      "& img":{
        verticalAlign: "middle",
        filter: image ? "none" : "grayscale(200%) brightness(60%)",
        display: "block",
        width: "100%",
      },
      "@media(min-width: 500px)":{
        width: fromMembers ? "150px" : "175px",
        height: fromMembers ? "150px" : "175px",
      },
      "@media(min-width: 769px)":{
        width: fromMembers ? "150px" : "190px",
        height: fromMembers ? "150px" : "190px",
      }
    },
  }

  return (
    <Box w="fit-content" 
      margin={fromMembers ? "0 auto" : {base: "0 auto 0.5rem auto", lg: "0"}}
      flexGrow={fromMembers ? 0 : 1}
      padding="0"
    > 
      <Box 
        sx={STYLES.mainStyles}
      >
        <Image 
          htmlWidth={225}
          htmlHeight="auto"
          src={renderImage}
          alt="Player's profile image"
        />
      </Box>
    </Box>
  )
}

export default ProfileImage