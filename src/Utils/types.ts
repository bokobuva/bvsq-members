import { ReactNode } from "react"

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

export interface IsMyProfileProps {
  isMyProfile: boolean
  // user: MemberProps | undefined
  user: MemberProps
}

export interface LoggedUserProps extends MemberProps {
  email: string,
  emailVerified: boolean | null,
  password: string,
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