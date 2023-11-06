export interface LoggedUserProps {
  user: {
    email: string,
    emailVerified: boolean | null,
    id: string,
    image?: string | null,
    name: string,
    password: string,
    role: string
    dateJoined: string | null
    gamesPlayed: number | null,
    teamName: string | null
    teamEmblem: string | null
    level: number | null
    experience: number | null
  }
}

export interface ProfilePageProps {
  isMyprofile: boolean
}