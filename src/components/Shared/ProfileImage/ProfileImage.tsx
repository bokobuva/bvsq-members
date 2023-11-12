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

  console.log("fromMembers", fromMembers)

  return (
    <Box w="-moz-fit-content" 
      margin={fromMembers ? "0 auto" : {base: "0 auto 1rem auto", lg: "0"}}
      flexGrow={fromMembers ? 0 : 1}
    > 
      <Box 
        sx={STYLES.mainStyles}
        // flexGrow={fromMembers ? 0 : 1}
        // flexGrow={1}
        // margin={fromMembers ? "0 auto" : {base: "0 auto 1rem auto", lg: "0"}}
      >
        <Image 
          htmlWidth={fromMembers ? 225 : 250}
          htmlHeight="auto"
          src={image || AvatarImage}
          alt="Player's profile image"
        />
      </Box>
    </Box>
  )
}

export default ProfileImage