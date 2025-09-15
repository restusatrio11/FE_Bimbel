import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Home,
  BarChart3,
  Trophy,
  Book,
  Users,
  User,
  Award,
  LogOut,
  Crown,
  Menu,
  X,
} from "lucide-react";
import { Button } from "./ui/button";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
  user?: any;
  onLogout?: () => void;
}

const Navigation = ({
  currentPage,
  onNavigate,
  user,
  onLogout,
}: NavigationProps) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Beranda", icon: Home },
    { id: "dashboard", label: "Dashboard", icon: BarChart3 },
    { id: "questions", label: "Bank Soal", icon: Book },
    { id: "leaderboard", label: "Peringkat", icon: Trophy },
    { id: "forum", label: "Forum", icon: Users },
    { id: "profile", label: "Profil", icon: User },
  ];

  const handleNavigation = (page: string) => {
    onNavigate(page);
    setIsMobileMenuOpen(false);
  };

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <>
      <motion.nav
        className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 5 }}
                whileTap={{ scale: 0.95 }}
              >
                <Award className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-lg sm:text-xl text-[#003366] font-Poppins font-medium">
                <span className="hidden sm:inline">STIS Academy</span>
                <span className="sm:hidden">STIS</span>
              </span>
            </motion.div>

            {/* Desktop Navigation */}
            <motion.div
              className="hidden lg:flex space-x-1"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, staggerChildren: 0.1 }}
            >
              {navItems.map((item, index) => {
                const Icon = item.icon;
                const isActive = currentPage === item.id;

                return (
                  <motion.button
                    key={item.id}
                    onClick={() => handleNavigation(item.id)}
                    className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200 font-Poppins relative overflow-hidden ${
                      isActive
                        ? "bg-gradient-to-r from-[#003366] to-[#0066CC] text-white shadow-lg"
                        : "text-[#003366] hover:bg-blue-50"
                    }`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.98 }}
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + index * 0.1 }}
                  >
                    {isActive && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-[#003366] to-[#0066CC]"
                        layoutId="activeTab"
                        transition={{
                          type: "spring",
                          bounce: 0.25,
                          duration: 0.6,
                        }}
                      />
                    )}
                    <motion.div className="relative z-10 flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: isActive ? 360 : 0 }}
                        transition={{ duration: 0.3 }}
                      >
                        <Icon className="w-4 h-4" />
                      </motion.div>
                      <span>{item.label}</span>
                    </motion.div>
                  </motion.button>
                );
              })}
            </motion.div>

            {/* Right Section */}
            <motion.div
              className="flex items-center gap-2 sm:gap-4"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.5 }}
            >
              {/* Points Display */}
              <motion.div
                className="bg-gradient-to-r from-[#66CCFF]/20 to-[#003366]/20 px-2 sm:px-4 py-2 rounded-xl"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <motion.span
                  className="text-[#003366] font-Poppins text-sm sm:text-base"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <span className="hidden sm:inline">
                    {user?.points || 0} Poin
                  </span>
                  <span className="sm:hidden">{user?.points || 0}p</span>
                </motion.span>
              </motion.div>

              {/* User Profile - Hidden on mobile, shown in mobile menu */}
              {user && (
                <motion.div
                  className="hidden sm:flex items-center gap-3"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  <div className="text-right hidden lg:block">
                    <div className="text-sm text-[#003366] font-Poppins font-medium">
                      {user.name}
                    </div>
                    <div className="text-xs text-gray-600 font-Poppins">
                      {user.level} • {user.isPremium ? "Premium" : "Basic"}
                    </div>
                  </div>
                  <motion.div
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#003366] to-[#66CCFF] flex items-center justify-center text-white font-Poppins font-medium"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {user.name?.charAt(0).toUpperCase()}
                  </motion.div>
                </motion.div>
              )}

              {/* Desktop Logout */}
              {onLogout && (
                <motion.div
                  className="hidden lg:block"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 }}
                >
                  <Button
                    onClick={handleLogout}
                    variant="outline"
                    size="sm"
                    className="border-red-200 text-red-600 hover:bg-red-50 hover:border-red-300 rounded-xl font-Poppins"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="ml-2">Keluar</span>
                  </Button>
                </motion.div>
              )}

              {/* Mobile Menu Button */}
              <motion.button
                className="lg:hidden p-2 rounded-xl text-[#003366] hover:bg-blue-50 transition-colors"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {isMobileMenuOpen ? (
                  <X className="w-6 h-6" />
                ) : (
                  <Menu className="w-6 h-6" />
                )}
              </motion.button>
            </motion.div>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="lg:hidden fixed inset-0 z-40 bg-black/50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              className="absolute top-16 left-0 right-0 bg-white/95 backdrop-blur-sm border-b border-blue-100 shadow-lg"
              initial={{ y: -100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -100, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 py-6 space-y-2">
                {/* User Info in Mobile */}
                {user && (
                  <motion.div
                    className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl mb-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                  >
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#003366] to-[#66CCFF] flex items-center justify-center text-white font-Poppins font-medium"
                      whileHover={{ scale: 1.05 }}
                    >
                      {user.name?.charAt(0).toUpperCase()}
                    </motion.div>
                    <div>
                      <div className="text-[#003366] font-Poppins font-medium">
                        {user.name}
                      </div>
                      <div className="text-sm text-gray-600 font-Poppins">
                        {user.level} • {user.isPremium ? "Premium" : "Basic"}
                      </div>
                      <div className="text-sm text-[#003366] font-Poppins">
                        {user?.points || 0} Poin
                      </div>
                    </div>
                  </motion.div>
                )}

                {/* Navigation Items */}
                {navItems.map((item, index) => {
                  const Icon = item.icon;
                  const isActive = currentPage === item.id;

                  return (
                    <motion.button
                      key={item.id}
                      onClick={() => handleNavigation(item.id)}
                      className={`w-full p-4 rounded-xl flex items-center gap-3 transition-all duration-200 font-Poppins ${
                        isActive
                          ? "bg-gradient-to-r from-[#003366] to-[#0066CC] text-white shadow-lg"
                          : "text-[#003366] hover:bg-blue-50"
                      }`}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + index * 0.05 }}
                      whileHover={{ scale: 1.02, x: 5 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span>{item.label}</span>
                      {isActive && (
                        <motion.div
                          className="ml-auto w-2 h-2 bg-white rounded-full"
                          layoutId="activeMobile"
                          transition={{
                            type: "spring",
                            bounce: 0.25,
                            duration: 0.6,
                          }}
                        />
                      )}
                    </motion.button>
                  );
                })}

                {/* Mobile Logout */}
                {onLogout && (
                  <motion.button
                    onClick={handleLogout}
                    className="w-full p-4 rounded-xl flex items-center gap-3 text-red-600 hover:bg-red-50 transition-all duration-200 font-Poppins mt-4 border-t border-gray-200 pt-4"
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    whileHover={{ scale: 1.02, x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <LogOut className="w-5 h-5" />
                    <span>Keluar</span>
                  </motion.button>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navigation;
