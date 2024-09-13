import {
  createContext,
  ReactNode,
  useState,
  Dispatch,
  SetStateAction,
} from "react";
import axios from "axios";
import { MemberProps } from "../utils/types";
import { SessionProps, TierProps } from "../utils/types";

interface ContextProviderProps {
  children: ReactNode;
}

export const initialSession = {
  email: "",
  id: 0,
  image: null,
  last_active: "",
  name: "",
  ranks: [],
  role: "",
  pending_requests: {
    promotion: false,
    experience: false,
  },
};

const initialLoggedUser = {
  id: 0,
  image: null, // string ke bide url-to od baza
  name: "",
  date_joined: new Date(),
  games_played: 0,
  dateJoined: new Date(),
  gamesPlayed: 0,
  rank: null,
  rankEmblem: null,
  level: 0,
  experience: 0,
};

type SessionArg = (() => void) | (() => null);

interface ContextState {
  loggedUser: MemberProps;
  session: SessionProps;
  handleGetSession: (arg1: SessionArg, arg2: SessionArg) => void;
  tierData: TierProps[];
  setTierData: Dispatch<SetStateAction<TierProps[]>>;
  setSelectedUser: Dispatch<SetStateAction<MemberProps>>;
  setSession: Dispatch<SetStateAction<SessionProps>>;
}

export const Context = createContext<ContextState>({
  loggedUser: initialLoggedUser,
  session: initialSession,
  handleGetSession: () => {},
  tierData: [],
  setTierData: () => [],
  setSelectedUser: () => {},
  setSession: () => {},
});

export const ContextProvider: React.FC<ContextProviderProps> = ({
  children,
}: ContextProviderProps) => {
  const [loggedUser, setSelectedUser] =
    useState<MemberProps>(initialLoggedUser);
  const [session, setSession] = useState<SessionProps>(initialSession);
  const [tierData, setTierData] = useState<TierProps[]>([]);

  const handleGetSession = (
    navigateToSuccess: SessionArg,
    navigateToError: SessionArg
  ) => {
    axios
      .get("/api/session")
      .then((res) => {
        if (res?.statusText === "OK") {
          setSession({ ...res.data });
          navigateToSuccess();
        }
      })
      .catch((error) => {
        if (error.response?.statusText === "Unauthorized") {
          navigateToError();
        }
      });
  };

  const contextObj = {
    loggedUser,
    session,
    handleGetSession,
    tierData,
    setTierData,
    setSelectedUser,
    setSession,
  };

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
};
