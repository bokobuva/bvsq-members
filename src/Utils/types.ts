export interface MemberProps {
  id: number,
  image: string | null, // string ke bide url-to od baza
  name: string,
  role: string, // ke se trgne
  dateJoined: string | null,
  gamesPlayed: number | null,
  teamName: string | null,
  // rank: string | null
  teamEmblem: string | null,
  //rankEmblem: string | null
  level: number | null,
  experience: number | null
}

export interface IsMyProfileProps extends MemberProps{
  isMyProfile: boolean
}

export interface UserProfileProps extends MemberProps {
  email?: string,
  emailVerified?: boolean | null,
  password?: string,
}

export interface LoginToServerProps {
  email: string | null,
  password: string | null
}

export interface SessionData {
  email: string,
  id: number,
  image: string | null
  last_active: string,
  name: string,
  ranks: [],
  role: string
}

export interface SessionProps {
  email:string
  id: number
  image: string | null
  last_active: string
  name: string
  ranks: string[]
  role: string
}

export interface TierImageProps {
  id: number,
  url: string,
  title?: string,
  tier_id?: number,
  created_at?: string,
  updated_at?: string
}

export interface TierProps {
  id: number,
  user_id: number,
  order?: number,
  created_at?: string,
  updated_at?: string,
  images: TierImageProps[],
}

export interface ExperiencePromotionDataProps {
  id: number;
  type: string;
  name: string;
  created_at: string;
  updated_at: string;
}