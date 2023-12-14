import {
  createContext,
  // useReducer,
  // useEffect,
  ReactNode,
  useState,
} from "react";
// import { reducer, initialState } from "./reducer";
// import { constants } from "../constants/FEConstants";
import axios from "axios";
import { UserProfileProps } from "../utils/types";
import { USER } from "../mock/dummyData";
import { SessionProps } from "../utils/types";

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

interface ContextState {
  loggedUser: UserProfileProps;
  session: SessionProps;
  handleGetSession: (
    arg1: (() => void) | (() => null),
    arg2: (() => void) | (() => null)
  ) => void;
}

export const Context = createContext<ContextState>({
  loggedUser: initialLoggedUser,
  session: initialSession,
  handleGetSession: () => {},
});

export const ContextProvider: React.FC<ContextProviderProps> = ({
  children,
}: ContextProviderProps) => {
  const [loggedUser, setLoggedUser] =
    useState<UserProfileProps>(initialLoggedUser);
  const [session, setSession] = useState<SessionProps>(initialSession);

  const handleGetSession = (
    navigateToSuccess: (() => void) | (() => null),
    navigateToError: (() => void) | (() => null)
  ) => {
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
  };

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
};
