import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { createBrowserRouter, RouterProvider } from "react-router";
import HomePage from "./pages/Home.jsx";
import AdminLogin from "./pages/auth/login/AdminLogin.jsx";
import SuperAdminLogin from "./pages/auth/login/SuperAdminLogin.jsx";
import DeveloperLogin from "./pages/auth/login/DeveloperLogin.jsx";
import SuperAdminSignup from "./pages/auth/signup/SuperAdminSignup.jsx";
import SuperAdminDashboard from "./pages/superAdmin/SuperAdminDashboard.jsx";
import ErrorPage from "./pages/Error.jsx";
import AdminDashboard from "./pages/admin/AdminDashboard.jsx";
import DeveloperDashboard from "./pages/developer/DeveloperDashboard.jsx";
import { ThemeProvider, CssBaseline, createTheme } from "@mui/material";
import { MsalProvider } from "@azure/msal-react";
import { PublicClientApplication } from "@azure/msal-browser";
import { msalConfig } from "./authConfig.js";

const msalInstance = new PublicClientApplication(msalConfig);

const theme = createTheme();

const routesConfig = [
  {
    path: "/",
    errorElement: <ErrorPage />,
    element: <HomePage />,
  },
  {
    path: "/super-admin-signup",
    element: <SuperAdminSignup />,
  },
  {
    path: "/super-admin-login",
    element: <SuperAdminLogin />,
  },
  {
    path: "/admin-login",
    element: <AdminLogin />,
  },
  {
    path: "/developer-login",
    element: <DeveloperLogin />,
  },

  {
    path: "/super-admin/dashboard",
    element: <SuperAdminDashboard />,
  },
  {
    path: "/admin/dashboard",
    element: <AdminDashboard />,
  },
  {
    path: "/developer/dashboard",
    element: <DeveloperDashboard />,
  },
];
const router = createBrowserRouter(routesConfig);

createRoot(document.getElementById("root")).render(
  // <StrictMode>
  //   <RouterProvider router={router} />
  // </StrictMode>
  <ThemeProvider theme={theme}>
    <MsalProvider instance={msalInstance}>
      <CssBaseline />
      <RouterProvider router={router} />
    </MsalProvider>
  </ThemeProvider>
);
