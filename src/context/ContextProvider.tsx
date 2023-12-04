import { 
  createContext, 
  // useReducer, 
  useEffect,
  ReactNode,
  useState
} from "react";
// import { reducer, initialState } from "./reducer";
// import { constants } from "../constants/FEConstants";
import axios from "axios";
import { UserProfileProps } from "../utils/types";
import { USER } from "../mock/dummyData";
import { SessionProps } from "../utils/types";

interface ContextState {
  loggedUser: UserProfileProps,
  session: SessionProps,
  isAuthenticated: boolean
  desiredRoute?: string,
  isLogged: boolean
  changeIsLogged: (logged: boolean) => void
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
  isAuthenticated: false,
  desiredRoute: undefined,
  isLogged: false,
  changeIsLogged: (_arg: boolean) => {} 
});

export const ContextProvider: React.FC<ContextProviderProps> = ({ children }: ContextProviderProps) => {
  const [loggedUser, setLoggedUser] = useState<UserProfileProps>(initialLoggedUser)
  const [session, setSession] = useState<SessionProps>(initialSession)
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false)
  const [desiredRoute, setDesiredRoute] = useState<string>()
  const [isLogged, setIsLogged] = useState<boolean>(false)

  //this function is called each time a member loggs in or logs out from their account
  const changeIsLogged = (_arg: boolean) => {
    setIsLogged(_arg);
    setIsAuthenticated(_arg)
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
  

  useEffect(() => {

    const desiredRouteInStorage = localStorage.getItem("desiredRoute")

    if(isAuthenticated && desiredRouteInStorage) {
      setDesiredRoute(desiredRouteInStorage)
    }

    handleGetSession()

  }, [isAuthenticated, session.statusText, isLogged])

  const contextObj = {
    loggedUser,
    session,
    isAuthenticated,
    desiredRoute,
    isLogged,
    changeIsLogged
  }

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
}