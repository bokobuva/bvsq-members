export interface LoggedUserProps {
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

export interface MemberProps {
  id: string,
  image: string | null,
  name: string,
  role: string
  dateJoined: string | null
  gamesPlayed: number | null,
  teamName: string | null
  teamEmblem: string | null
  level: number | null
  experience: number | null
}

export interface ProfilePageProps {
  isMyProfile: boolean
  user: MemberProps | undefined
}

export interface LoginToServerProps {
  email: string,
  password: string
}


// export interface ContextProps {
//   handleLogin: (arg: LoginToServerProps) => object
//   handleLogout: () => object
//   handleGetSession: () => object
// }