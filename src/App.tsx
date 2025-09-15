import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Book, Trophy, Users, User, Home, BarChart3 } from "lucide-react";
import LandingPage from "./components/LandingPage";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import Leaderboard from "./components/Leaderboard";
import QuestionBank from "./components/QuestionBank";
import Forum from "./components/Forum";
import Profile from "./components/Profile";
import Navigation from "./components/Navigation";
import PremiumUpgrade from "./components/PremiumUpgrade";
import { logout as apiLogout } from "./services/Api";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const [user, setUser] = useState(null);
  const [isPremium, setIsPremium] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setIsAuthenticated(true);
      setCurrentPage("dashboard"); // langsung redirect
      // bisa juga setUser jika fetch profile dari API
    }
  }, []);

  const pageVariants = {
    initial: {
      opacity: 0,
      y: 20,
      scale: 0.98,
    },
    in: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.4, 0, 0.2, 1],
      },
    },
    out: {
      opacity: 0,
      y: -20,
      scale: 1.02,
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const handleLogin = (userData: any) => {
    // Assuming userData contains the token from the login API response
    const token = userData.token;
    if (token) {
      localStorage.setItem("token", token);
    }
    setUser(userData.user); // Assuming user data is nested
    setIsAuthenticated(true);
    setShowLogin(false);
    setCurrentPage("dashboard");
  };

  const handleLogout = async () => {
    const token = localStorage.getItem("token");
    if (!token) return;

    try {
      await apiLogout(token); // panggil API Laravel
      localStorage.removeItem("token");
      setUser(null);
      setIsAuthenticated(false);
      setCurrentPage("home");
    } catch (err) {
      console.error("Logout gagal:", err);
    }
  };

  const handleNavigateToLogin = () => {
    setShowLogin(true);
  };

  const handleBackToHome = () => {
    setShowLogin(false);
    setCurrentPage("home");
  };

  const handleUpgradeSuccess = () => {
    setIsPremium(true);
    setUser((prev) => (prev ? { ...prev, isPremium: true } : null));
    setCurrentPage("dashboard");
  };

  const renderPage = () => {
    if (showLogin) {
      return <Login onLogin={handleLogin} onBack={handleBackToHome} />;
    }

    switch (currentPage) {
      case "home":
        return (
          <LandingPage
            onNavigate={setCurrentPage}
            onLogin={handleNavigateToLogin}
            isAuthenticated={isAuthenticated}
          />
        );
      case "dashboard":
        return isAuthenticated ? (
          <Dashboard
            user={user}
            onNavigate={setCurrentPage}
            isPremium={isPremium || user?.isPremium}
            onUpgradeClick={() => setCurrentPage("premium")}
          />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      case "leaderboard":
        return isAuthenticated ? (
          <Leaderboard />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      case "questions":
        return isAuthenticated ? (
          <QuestionBank />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      case "forum":
        return isAuthenticated ? (
          <Forum />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      case "profile":
        return isAuthenticated ? (
          <Profile />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      case "premium":
        return isAuthenticated ? (
          <PremiumUpgrade
            onUpgradeSuccess={handleUpgradeSuccess}
            onBack={() => setCurrentPage("dashboard")}
          />
        ) : (
          <Login onLogin={handleLogin} onBack={handleBackToHome} />
        );
      default:
        return (
          <LandingPage
            onNavigate={setCurrentPage}
            onLogin={handleNavigateToLogin}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 relative overflow-hidden">
      {/* Animated background elements */}
      <motion.div
        className="absolute top-0 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"
        animate={{
          x: [0, 100, 0],
          y: [0, -50, 0],
          scale: [1, 1.1, 1],
        }}
        transition={{
          duration: 20,
          repeat: Infinity,
          ease: "linear",
        }}
      />
      <motion.div
        className="absolute bottom-0 right-0 w-80 h-80 bg-cyan-200/20 rounded-full blur-3xl"
        animate={{
          x: [0, -80, 0],
          y: [0, 30, 0],
          scale: [1, 0.9, 1],
        }}
        transition={{
          duration: 25,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {currentPage !== "home" && !showLogin && isAuthenticated && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
            >
              <Navigation
                currentPage={currentPage}
                onNavigate={setCurrentPage}
                user={user}
                onLogout={handleLogout}
              />
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial="initial"
            animate="in"
            exit="out"
            variants={pageVariants}
          >
            {renderPage()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
