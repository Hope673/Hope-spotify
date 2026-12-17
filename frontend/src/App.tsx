import { Routes, Route } from "react-router";
import Home from "./pages/Home";
import AuthCallback from "./pages/auth/AuthCallback";
import { AuthenticateWithRedirectCallback } from "@clerk/react";
import MainLayout from "./layout/MainLayout";
import Chat from "./pages/Chat";
import Album from "./pages/album/Album";
import Admin from "./pages/admin/Admin";
const App = () => {
  return (
    <Routes>
      <Route
        path="/sso-callback"
        element={
          <AuthenticateWithRedirectCallback
            signInForceRedirectUrl="/auth-callback"
            signUpForceRedirectUrl="/auth-callback"
          />
        }
      />
      <Route path="/auth-callback" element={<AuthCallback />} />
      <Route path="/admin" element={<Admin />} />
      <Route element={<MainLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/chat" element={<Chat />} />
        <Route path="/albums/:albumId" element={<Album />} />
      </Route>
    </Routes>
  );
};

export default App;
