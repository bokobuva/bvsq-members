import { 
  createContext, 
  // useReducer, 
  useEffect,
  ReactNode,
  useState
} from "react";
// import { reducer, initialState } from "./reducer";
// import { constants } from "../constants/FEConstants";
import { LoginToServerProps } from "../utils/types";
import axios from "axios";
import { UserProfileProps } from "../utils/types";
import { USER } from "../mock/dummyData";
import { SessionProps } from "../utils/types";

interface ContextState {
  loggedUser: UserProfileProps,
  session: SessionProps,
  isAuthenticated: boolean
}

interface ContextProviderProps  {
  children: ReactNode
}

const initialLoggedUser = {
  id: "",
  image: null,
  name: "",
  role: "",
  dateJoined: "",
  gamesPlayed: 0,
  teamName: "",
  teamEmblem: "",
  level: 0,
  experience: 0,
  email: "",
  emailVerified: null,
  password: "",
}

const initialSession = {
  data: {},
  status: 0,
  statusText: ""
}

export const Context = createContext<ContextState>({
  loggedUser: initialLoggedUser, 
  session: initialSession, 
  isAuthenticated: false
});

export const ContextProvider: React.FC<ContextProviderProps> = ({ children }: ContextProviderProps) => {

  const [loggedUser, setLoggedUser] = useState<UserProfileProps>(initialLoggedUser)
  const [session, setSession] = useState<SessionProps>(initialSession)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)

  const handleLoginToServer = (_arg: LoginToServerProps) => {
     axios.post("/api/login", {
      email: _arg.email,
      password: _arg.password
    }).then(() => handleGetSession())
  }

  const handleGetSession = () => {
    axios.get('/api/session')
      .then(res => {
        if(res?.statusText === "OK") {
          setLoggedUser(USER)
          setSession({data: res.data, status: res.status, statusText: res.statusText})
          setIsAuthenticated(true)
        }
      })
      .catch(error => {
        if(error.response.statusText === "Unauthorized" ) {
          setLoggedUser(initialLoggedUser)
          setSession(initialSession)
          setIsAuthenticated(false)
      }})
  }

  const handleLogoutFromServer = () => {
    axios.post("/api/logout")
    .then(() => handleGetSession())
  }

  useEffect(() => {
    // if(!isAuthenticated) {
    //   handleLoginToServer({
    //     email: 'aleksandar.sarov@yahoo.com', 
    //     password:'bvsq21!!'
    //   })
      
    // }

    // handleLogoutFromServer()

    // !(session.statusText === "OK") && handleLogoutFromServer()

    

  }, [isAuthenticated, session.statusText])

  const contextObj = {
    loggedUser,
    session,
    isAuthenticated
  }

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
}