import React from 'react';
import { Home, BarChart3, Trophy, Book, Users, User, Award } from 'lucide-react';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navigation = ({ currentPage, onNavigate }: NavigationProps) => {
  const navItems = [
    { id: 'home', label: 'Beranda', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'questions', label: 'Bank Soal', icon: Book },
    { id: 'leaderboard', label: 'Peringkat', icon: Trophy },
    { id: 'forum', label: 'Forum', icon: Users },
    { id: 'profile', label: 'Profil', icon: User },
  ];

  return (
    <nav className="bg-white/80 backdrop-blur-sm border-b border-blue-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-xl flex items-center justify-center">
              <Award className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl text-[#003366] font-Poppins font-medium">STIS Academy</span>
          </div>
          
          <div className="flex space-x-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentPage === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all duration-200 font-Poppins ${
                    isActive
                      ? 'bg-gradient-to-r from-[#003366] to-[#0066CC] text-white shadow-lg'
                      : 'text-[#003366] hover:bg-blue-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span className="hidden sm:block">{item.label}</span>
                </button>
              );
            })}
          </div>
          
          <div className="flex items-center gap-4">
            <div className="bg-gradient-to-r from-[#66CCFF]/20 to-[#003366]/20 px-4 py-2 rounded-xl">
              <span className="text-[#003366] font-Poppins">2,450 Poin</span>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navigation;