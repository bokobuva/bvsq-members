import { 
  createContext, 
  // useReducer, 
  useEffect, 
  // useState, 
  // ReactNode,
  ReactPortal
} from "react";
// import { reducer, initialState } from "./reducer";
// import { constants } from "../constants/FEConstants";
import { LoginToServerProps } from "../utils/types";
import axios from "axios";

export const Context = createContext<{} | null>(null);

export const ContextProvider: React.FC<ReactPortal> = ({ children }) => {

  const handleLoginToServer = (_arg: LoginToServerProps) => {
     axios.post("/api/login", {
      email: _arg.email,
      password: _arg.password
    })
  }

  const handleGetSesion = () => {
    const session = axios.get('/api/session')

    console.log("session", session)
  }

  const handleLogoutFromServer = () => {
    axios.post("/api/logout")
  }

  useEffect(() => {
    // handleLoginToServer({
    //   email: 'aleksandar.sarov@yahoo.com', 
    //   password:'bvsq21!!'
    // })

    // handleLogoutFromServer()
    // handleGetSesion()
  }, [])

  const contextObj = {

  }

  return <Context.Provider value={contextObj}>{children}</Context.Provider>;
}