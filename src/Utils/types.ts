import { ReactNode } from "react"

export interface IsMyProfileProps {
  isMyProfile: boolean
  user: MemberProps | undefined
}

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

export interface MemberInfoSectionProps extends IsMyProfileProps {
  tabIndex: number,
  handleChangeTabIndex: (arg: number) => void
}

export interface ProfilePageProps extends IsMyProfileProps {
  Tab1?: ReactNode,
  Tab2?: ReactNode,
  Tab3?: ReactNode,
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