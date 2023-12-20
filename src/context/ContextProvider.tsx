import {
  createContext,
  // useReducer,
  // useEffect,
  ReactNode,
  useState,
  Dispatch,
  SetStateAction
} from "react";
// import { reducer, initialState } from "./reducer";
// import { constants } from "../constants/FEConstants";
import axios from "axios";
import { UserProfileProps } from "../utils/types";
import { USER } from "../mock/dummyData";
import { SessionProps, TierDataProps } from "../utils/types";

interface ContextProviderProps {
  children: ReactNode;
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
};

const initialSession = {
  data: {},
  status: 0,
  statusText: "",
};

const initialTierData = {}

type SessionArg = (() => void) | (() => null)

interface ContextState {
  loggedUser: UserProfileProps;
  session: SessionProps;
  handleGetSession: (
    arg1: SessionArg ,
    arg2: SessionArg 
  ) => void;
  tierData: TierDataProps
  setTierData: Dispatch<SetStateAction<TierDataProps>>
}

export const Context = createContext<ContextState>({
  loggedUser: initialLoggedUser,
  session: initialSession,
  handleGetSession: () => {},
  tierData: {},
  setTierData: () => {}
});

export const ContextProvider: React.FC<ContextProviderProps> = ({
  children,
}: ContextProviderProps) => {
  const [loggedUser, setLoggedUser] =
    useState<UserProfileProps>(initialLoggedUser);
  const [session, setSession] = useState<SessionProps>(initialSession);
  const [tierData, setTierData] = useState<TierDataProps>(initialTierData)

  const handleGetSession = (navigateToSuccess: SessionArg, navigateToError: SessionArg) => {
    axios
      .get("/api/session")
      .then((res) => {
        if (res?.statusText === "OK") {
          setLoggedUser(USER);
          setSession({
            data: res.data,
            status: res.status,
            statusText: res.statusText,
          });
          navigateToSuccess();
        }
      })
      .catch((error) => {
        if (error.response?.statusText === "Unauthorized") {
          setLoggedUser(initialLoggedUser);
          setSession(initialSession);
          navigateToError();
        }
      });
  };

  const contextObj = {
    loggedUser,
    session,
    handleGetSession,
    tierData, 
    setTierData
  };

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
};
