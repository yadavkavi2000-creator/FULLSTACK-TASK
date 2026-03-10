import { Routes, Route } from "react-router-dom";
import QueryProvider from "./providers/QueryProvider.jsx";
import LoginPage from "./pages/Login.jsx";
import RegisterPage from "./pages/Register.jsx";
import ProfilePage from "./pages/Profile.jsx";
import VerifyEmailPage from "./pages/VerifyEmail.jsx";

export default function App() {
  return (
    <QueryProvider>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/verify-email" element={<VerifyEmailPage />} />
      </Routes>
    </QueryProvider>
  );
}


