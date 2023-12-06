import "./App.css";
import { ChakraProvider, extendTheme } from "@chakra-ui/react";
import {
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
import ErrorPage from "./pages/ErrorPage/ErrorPage.js";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import ProtectedRoute from "./components/ProtectedRoute/ProtectedRoute.js";
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';

const theme = extendTheme({
  colors,
  icons,
});

const router = createBrowserRouter([
  {
    path: "/",
    element: <ProtectedRoute />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "auth/my-profile",
        element: <ProtectedPageLayout children={<MyProfile />} />,
      },
      {
        path: "auth/account-settings",
        element: <ProtectedPageLayout children={<AccountSettings />} />,
      },
      {
        path: "auth/members",
        element: <ProtectedPageLayout children={<MembersPage />} />,
      },
      {
        path: "auth/members/:id",
        element: <ProtectedPageLayout children={<MemberProfilePage />} />,
      },
      {
        path: "*",
        element: <ErrorPage />
      }
    ],
  },
  {
    path: "/login",
    element: <LoginPage />,
    errorElement: <ErrorPage />,
  },
]);

const queryClient = new QueryClient()


const App: React.FC = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <ContextProvider>
        <ChakraProvider theme={theme}>
          <RouterProvider router={router} />
        </ChakraProvider>
      </ContextProvider>
      <ReactQueryDevtools />
    </QueryClientProvider>
  );
};

export default App;
