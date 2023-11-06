import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import colors from "./theme/colors.js"
import icons from "./theme/icons.js"
import ProtectedPageLayout from "./components/Protected/ProtectedPageLayout/ProtectedPageLayout";
import MyProfile from "./pages/MyProfile/MyProfile.js";
import AccountSettings from "./pages/AccountSettings/AccountSettings.js";
import "./App.css";

import { BrowserRouter as Router, Route, Routes, Navigate } from "react-router-dom";

const theme = extendTheme({
  colors,
  icons
})


const App: React.FC = () => {

  return (
      <ChakraProvider theme={theme}>
        <Router>
          <Routes>
            <Route index path="/auth/my-profile" element={<ProtectedPageLayout children={<MyProfile />}/>} />
            <Route path="/auth/account-settings" element={<ProtectedPageLayout children={<AccountSettings />}/>} />
            <Route path="*" element={<Navigate to="/auth/my-profile" replace />} />
          </Routes>
        </Router>
      </ChakraProvider>
  );
};

export default App;
