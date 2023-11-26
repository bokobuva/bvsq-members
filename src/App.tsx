import "./App.css";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import {
  BrowserRouter as Router,
  Route,
  Routes,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import colors from "./theme/colors.js";
import icons from "./theme/icons.js";
import ProtectedPageLayout from "./components/ProtectedPageLayout/ProtectedPageLayout";
import MyProfile from "./pages/MyProfile/MyProfile.js";
import AccountSettings from "./pages/AccountSettings/AccountSettings.js";
import MembersPage from "./pages/MembersPage/MembersPage.js";
import MemberProfilePage from "./pages/MemberProfilePage/MemberProfilePage.js";
import { ContextProvider } from "./context/ContextProvider.js";
import LoginPage from "./pages/LoginPage/LoginPage.js";
import { ProtectedRoute } from "./components/ProtectedRoute/ProtectedRoute.js";
import ErrorPage from "./pages/ErrorPage/ErrorPage.js";

const theme = extendTheme({
  colors,
  icons,
});

const router = createBrowserRouter([
  {
    path: "/auth/",
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "my-profile",
        element: <ProtectedPageLayout children={<MyProfile />} />,
        // loader: teamLoader,
      },
      {
        path: "account-settings",
        element: <ProtectedPageLayout children={<AccountSettings />} />,
      },
      {
        path: "members",
        element: <ProtectedPageLayout children={<MembersPage />} />,
      },
      {
        path: "members/:id",
        element: <ProtectedPageLayout children={<MemberProfilePage />} />,
      },
      {
        path: "*",
        element: <ProtectedPageLayout children={<MyProfile />} />
      }
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
]);



const App: React.FC = () => {

  return (
    <ContextProvider>
      <ChakraProvider theme={theme}>
        <RouterProvider router={router} />
        <Router>
          <Routes>
            <Route path="/login" element={<LoginPage />} />
            <Route element={<ProtectedRoute />} />
          </Routes>
        </Router>
      </ChakraProvider>
    </ContextProvider>
  );
};

export default App;
