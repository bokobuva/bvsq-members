export interface RankData {
    user_id: number, 
    rank_id: number, 
    type: string, 
    created_at: Date,
    updated_at: Date,
}
export interface Rank {
  created_at: Date,
  data: RankData,
  id: number,
  image: string
  minimum_experience: number,
  name: string,
  order: number,
  requirements: string,
  updated_at: Date
}

// export interface Rank {
//   id: number;
//   name: string;
//   minimum_experience: number;
//   requirements: string;
//   order: number;
//   created_at: string;
//   updated_at: string;
//   image: string;
// }

export interface MemberProps {
  id: number;
  image: string | null; // string ke bide url-to od baza
  name: string;
  dateJoined: Date;
  gamesPlayed: number | null;
  ranks: Rank[];
  rankEmblem: string | null;
  level: number;
  experience: number;
  date_joined: Date;
  games_played: number | null;
  rank: string
}

export interface SessionProps {
  email: string | number | readonly string[] | undefined;
  id: number;
  image: string | null;
  last_active: string;
  name: string;
  ranks: string[];
  role: string;
  pending_requests: {
    promotion: boolean;
    experience: boolean;
  };
}

export interface IsMyProfileProps extends MemberProps {
  isMyProfile: boolean;
}

export interface LoginToServerProps {
  email: string | number | readonly string[] | undefined;
  password: string | number | readonly string[] | undefined;
}
export interface SignUpProps {
  name: string | null;
  password: string | null;
}

export interface TierImageProps {
  id: number;
  url: string;
  title?: string;
  tier_id?: number;
  created_at?: string;
  updated_at?: string;
}

export interface TierProps {
  id: number;
  user_id: number;
  order?: number;
  created_at?: string;
  updated_at?: string;
  images: TierImageProps[];
}

export interface ExperiencePromotionDataProps {
  id: number;
  type: string;
  name: string;
  created_at: string;
  updated_at: string;
}

// export interface HistoryMessageProps {
//   id: number;
//   user: string;
//   messageTitle: string;
//   reward?: string;
//   clubInfo: string;
//   playerInfo?: string;
//   date: string;
// }
// export interface HistoryMessageProps {
//   userId: number,
//   id: number,
//   title?: string,
//   body?: string
//   completed?: boolean
// }
export interface HistoryMessageProps {
  text: string,
  name: string,
  id: number,
  user_id: number,
  member?: MemberProps,
  created_at: Date
}



