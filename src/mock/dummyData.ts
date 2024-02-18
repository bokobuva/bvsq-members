import Member1Image from "../static/avatar_1.jpg"
import Member2Image from "../static/avatar.jpg"
import Member3Image from "../static/profile_img_1.jpg"
import LargeImage from "../static/large_img.jpg"
import Gun from "../static/gun.avif"
import Gun2 from "../static/gun2.avif"
import { UserProfileProps, TierImageProps, HistoryMessageProps } from "../utils/types"

export const USER: UserProfileProps = {
  email : "username_1@email.com",
  emailVerified: null,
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


export const Tier1: TierImageProps[] = [
  {
    id: 1,
    url: Member1Image
  }, 
  {
    id: 2,
    url: Member2Image
  }, 
  {
    id: 3,
    url: Member3Image
  }, 
  {
    id: 4,
    url: LargeImage
  }, 
  {
    id: 12,
    url: Gun
  }, 
  {
    id: 13,
    url: Gun2
  }, 
]

export const Tier2: TierImageProps[] = [
  {
    id: 8,
    url: Member1Image
  }, 
  {
    id: 9,
    url: Member2Image
  }, 
]
export const Tier3: TierImageProps[] = [
  {
    id: 10,
    url: Member1Image
  }, 
  {
    id: 11,
    url: Member2Image
  },
]

export const TierData: string = JSON.stringify([
  { id: 1, images: Tier1 },
  { id: 2, images: Tier2 },
  { id: 3, images: Tier3 },
])

export const HistoryDummyData: HistoryMessageProps[] = [
  {
    id: 1,
    user: "Aleksandar",
    messageTitle: "received",
    reward: "1300 XP",
    clubInfo: "1 CLUB POINT for for buying one of our latest BVSQ helmets",
    playerInfo: "for buying the BVSQ helmet",
    date: "18.02.2024"
  },
  {
    id: 2,
    user: "Boko",
    messageTitle: "received",
    reward: "1500 XP",
    clubInfo: "1 CLUB POINT for for buying one of our latest BVSQ shotguns",
    playerInfo: "for buying the BVSQ shotgun",
    date: "18.02.2024"
  },
  {
    id: 3,
    user: "Mladen",
    messageTitle: "received",
    reward: "1700 XP",
    clubInfo: "1 CLUB POINT for for buying one of our latest BVSQ kevlar vests",
    playerInfo: "for buying the BVSQ kevlar vest",
    date: "18.02.2024"
  },
  {
    id: 4,
    user: "Aleksandar",
    messageTitle: "received",
    reward: "2300 XP",
    clubInfo: "1 CLUB POINT for for buying one of our latest BVSQ machine gun",
    playerInfo: "for buying the BVSQ machine gun",
    date: "18.02.2024"
  },
]