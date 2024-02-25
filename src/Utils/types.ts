export interface MemberProps {
  id: number,
  image: string | null, // string ke bide url-to od baza
  name: string,
  dateJoined: Date,
  gamesPlayed: number | null,
  rank: string | null
  rankEmblem: string | null
  level: number,
  experience: number
}

export interface PendingPromotionExperience {
  promotion: boolean, 
  experience: boolean
}

export interface SessionProps {
  email:string
  id: number
  image: string | null
  last_active: string
  name: string
  ranks: string[]
  role: string
  isPending: PendingPromotionExperience
}

export interface IsMyProfileProps extends MemberProps{
  isMyProfile: boolean
}

export interface LoginToServerProps {
  email: string | null,
  password: string | null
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

export interface HistoryMessageProps {
  id: number
  user: string,
  messageTitle: string
  reward?: string
  clubInfo: string,
  playerInfo?: string
  date: string
}

export interface HistoryBoxProps {
  title: string
  history?: HistoryMessageProps[]
}