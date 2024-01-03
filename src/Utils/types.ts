export interface MemberProps {
  id: number,
  image: string | null,
  name: string,
  role: string,
  dateJoined: string | null,
  gamesPlayed: number | null,
  teamName: string | null,
  teamEmblem: string | null,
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
// tierId, imageSrc // pri dodavanje na slika kon postoecki tier

// nov tier propery title""//