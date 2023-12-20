export interface MemberProps {
  id: string,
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

export interface SessionProps {
  data: object,
  status: number,
  statusText: string
}

export interface TierImageProps {
  imageId: string,
  imageSrc: string
}

export interface TierProps {
  title: string
  tierId: string,
  arr: TierImageProps[],
}

export interface TierDataProps {
  [key: string]: TierProps
}

// tierId, imageSrc // pri dodavanje na slika kon postoecki tier

// nov tier propery title""//