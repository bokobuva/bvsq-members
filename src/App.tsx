import { ReactNode } from "react";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import colors from "./theme/colors.js"
import icons from "./theme/icons.js"
import ProtectedPageLayout from "./Protected/ProtectedPageLayout/ProtectedPageLayout.js";
import MyProfile from "./MyProfile/MyProfile.js";
import "./App.css";

import { BrowserRouter as Router, Route, Routes } from "react-router-dom";

const theme = extendTheme({
  colors,
  icons
})


export type LoggedUserProps = {
  email: string,
  emailVerified?: boolean,
  id: string,
  image?: string | null,
  name: string,
  password: string,
  role: string
  dateJoined?: string
  gamesPlayed?: number,
  teamName?: string
  teamEmblem?: string
  level?: number
  experience?: number
}


const App: React.FC = () => {

  return (
      <ChakraProvider theme={theme}>
        <Router>
          <Routes>
            <Route index path="/auth/my-profile" element={<ProtectedPageLayout children={<MyProfile />}/>} />
            <Route path="/auth/account-settings" element={<ProtectedPageLayout children={<MyProfile />}/>} />
          </Routes>
        </Router>
      </ChakraProvider>
  );
};

export default App;
