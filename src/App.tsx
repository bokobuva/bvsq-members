import "./App.css";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";
import colors from "./theme/colors.js"
import icons from "./theme/icons.js"
import ProtectedPageLayout from "./components/ProtectedPageLayout/ProtectedPageLayout";
import MyProfile from "./pages/MyProfile/MyProfile.js";
import AccountSettings from "./pages/AccountSettings/AccountSettings.js";
import MembersPage from "./pages/MembersPage/MembersPage.js";
import MemberProfilePage from "./pages/MemberProfilePage/MemberProfilePage.js";
import { ContextProvider } from "./context/ContextProvider.js";

const theme = extendTheme({
  colors,
  icons
})

const App: React.FC = () => {
  return (
    <ContextProvider>
      <ChakraProvider theme={theme}>
        <Router>
          <Routes>
            <Route index path="/auth/my-profile" element={<ProtectedPageLayout children={<MyProfile />}/>} />
            <Route path="/auth/account-settings" element={<ProtectedPageLayout children={<AccountSettings />}/>} />
            <Route path="/auth/members" element={<ProtectedPageLayout children={<MembersPage />}/>} />
            <Route path="/auth/members/:name" element={<ProtectedPageLayout children={<MemberProfilePage/>}/>} />
            <Route path="*" element={<Navigate to="/auth/my-profile" replace />} />
          </Routes>
        </Router>
      </ChakraProvider>
    </ContextProvider>
  );
};

export default App;
