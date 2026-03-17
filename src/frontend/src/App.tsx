import { AuthProvider, useAuth } from "@/context/AuthContext";
import { AdminDashboard } from "@/pages/AdminDashboard";
import { LandingPage } from "@/pages/LandingPage";
import { LoginPage } from "@/pages/LoginPage";
import { PeerDashboard } from "@/pages/PeerDashboard";
import { SignupPage } from "@/pages/SignupPage";
import { UserDashboard } from "@/pages/UserDashboard";
import { useState } from "react";

type Page =
  | "landing"
  | "login"
  | "signup"
  | "user-dashboard"
  | "peer-dashboard"
  | "admin-dashboard";

function AppInner() {
  const { currentUser } = useAuth();
  const [currentPage, setCurrentPage] = useState<Page>("landing");

  function navigate(page: string) {
    setCurrentPage(page as Page);
  }

  // If user is logged in and tries to go to landing/login/signup, redirect to their dashboard
  function getEffectivePage(): Page {
    if (
      currentUser &&
      (currentPage === "landing" ||
        currentPage === "login" ||
        currentPage === "signup")
    ) {
      if (currentUser.role === "Admin") return "admin-dashboard";
      if (currentUser.role === "Peer Support") return "peer-dashboard";
      return "user-dashboard";
    }
    return currentPage;
  }

  const page = getEffectivePage();

  switch (page) {
    case "login":
      return <LoginPage onNavigate={navigate} />;
    case "signup":
      return <SignupPage onNavigate={navigate} />;
    case "user-dashboard":
      return <UserDashboard onNavigate={navigate} />;
    case "peer-dashboard":
      return <PeerDashboard onNavigate={navigate} />;
    case "admin-dashboard":
      return <AdminDashboard onNavigate={navigate} />;
    default:
      return <LandingPage onNavigate={navigate} />;
  }
}

export default function App() {
  return (
    <AuthProvider>
      <AppInner />
    </AuthProvider>
  );
}
