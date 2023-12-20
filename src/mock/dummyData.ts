import Member1Image from "../static/avatar_1.jpg"
import Member2Image from "../static/avatar.jpg"
import Member3Image from "../static/profile_img_1.jpg"
import LargeImage from "../static/large_img.jpg"
import Gun from "../static/gun.avif"
import Gun2 from "../static/gun2.avif"
import { MemberProps, UserProfileProps, TierDataProps, TierImageProps } from "../utils/types"

export const USER: UserProfileProps = {
  email : "username_1@email.com",
  emailVerified: null,
  id: "clmgpef4e000cv2zopx3d78ij",
  image: Member1Image,
  name: "User",
  password: "$2b$10$VFRVTQb0riCuECOx7dC4RuxGu45W8NRZVeXt11AHP9QU5YSR.24Ua",
  role: "Member",
  dateJoined: null,
  gamesPlayed: null,
  teamName: null,
  teamEmblem: null,
  level: null,
  experience: null,
}

export const Members: MemberProps[] = [
  {
    id: "1",
    image: Member2Image,
    name: "Member 1",
    role:"Commander",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "2",
    image: Member1Image,
    name: "Member 2",
    role: "Sergeant",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "3",
    image: Member3Image,
    name: "Member 3",
    role:"user",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "4",
    image: Member3Image,
    name: "Member 4",
    role:"Lieutenant",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "5",
    image: Member2Image,
    name: "Member 5",
    role:"Commander",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "6",
    image: Member1Image,
    name: "Member 6",
    role: "Sergeant",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "7",
    image: Member2Image,
    name: "Member 7",
    role:"user",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "8",
    image: Member3Image,
    name: "Member 8",
    role:"Lieutenant",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  },
  {
    id: "clmgpef4e000cv2zopx3d78ij",
    image: Member1Image,
    name: "User",
    role: "Member",
    dateJoined: null,
    gamesPlayed: null,
    teamName: null,
    teamEmblem: null,
    level: null,
    experience: null,
  }
]


export const Tier1: TierImageProps[] = [
  {
    imageId: "1",
    imageSrc: Member1Image
  }, 
  {
    imageId: "2",
    imageSrc: Member2Image
  }, 
  {
    imageId: "3",
    imageSrc: Member3Image
  }, 
  {
    imageId: "4",
    imageSrc: LargeImage
  }, 
  {
    imageId: "12",
    imageSrc: Gun
  }, 
  {
    imageId: "13",
    imageSrc: Gun2
  }, 
]

export const Tier2: TierImageProps[] = [
  {
    imageId: "8",
    imageSrc: Member1Image
  }, 
  {
    imageId: "9",
    imageSrc: Member2Image
  }, 
]
export const Tier3: TierImageProps[] = [
  {
    imageId: "10",
    imageSrc: Member1Image
  }, 
  {
    imageId: "11",
    imageSrc: Member2Image
  },
]

export const TierData: string = JSON.stringify({
  "tier1": { "tierId": "1", "arr": Tier1 },
  "tier2": { "tierId": "2", "arr": Tier2 },
  "tier3": { "tierId": "3", "arr": Tier3 },
})