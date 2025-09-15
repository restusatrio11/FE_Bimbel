import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Medal, Award, Crown, Zap, TrendingUp, Star } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

const Leaderboard = () => {
  const [currentTab, setCurrentTab] = useState('weekly');

  const leaderboardData = {
    daily: [
      { rank: 1, name: 'Ahmad Rizki', avatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080', points: 850, todayPoints: 250, badges: ['🏆', '⚡', '🎯'] },
      { rank: 2, name: 'Sari Indah', avatar: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080', points: 720, todayPoints: 220, badges: ['⚔️', '🧠', '🌟'] },
      { rank: 3, name: 'Budi Santoso', avatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080', points: 680, todayPoints: 180, badges: ['🎯', '📚', '⭐'] },
      { rank: 4, name: 'Maya Putri', avatar: 'https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080', points: 650, todayPoints: 170, badges: ['🏃', '💡', '🔥'] }
    ],
    weekly: [
      { rank: 1, name: 'Ahmad Rizki', avatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080', points: 3250, weeklyPoints: 1250, badges: ['🏆', '⚡', '🎯', '👑'] },
      { rank: 2, name: 'Sari Indah', avatar: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080', points: 2890, weeklyPoints: 980, badges: ['⚔️', '🧠', '🌟', '💎'] },
      { rank: 3, name: 'Budi Santoso', avatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080', points: 2670, weeklyPoints: 850, badges: ['🎯', '📚', '⭐', '🚀'] },
      { rank: 4, name: 'Maya Putri', avatar: 'https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080', points: 2450, weeklyPoints: 750, badges: ['🏃', '💡', '🔥', '✨'] },
      { rank: 5, name: 'Rio Mahendra', avatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080', points: 2320, weeklyPoints: 720, badges: ['💪', '🎲', '⚡'] }
    ],
    allTime: [
      { rank: 1, name: 'Ahmad Rizki', avatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080', points: 15420, allTimePoints: 15420, badges: ['���', '⚡', '🎯', '👑', '💎', '🌟'] },
      { rank: 2, name: 'Sari Indah', avatar: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080', points: 14580, allTimePoints: 14580, badges: ['⚔️', '🧠', '🌟', '💎', '🚀'] },
      { rank: 3, name: 'Budi Santoso', avatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080', points: 13750, allTimePoints: 13750, badges: ['🎯', '📚', '⭐', '🚀', '💪'] }
    ]
  };

  const currentUser = {
    rank: 12,
    name: 'Anda',
    points: 2450,
    badges: ['🏃', '⚔️', '🎯']
  };

  const getRankIcon = (rank: number) => {
    switch (rank) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-500" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-orange-500" />;
      default:
        return <div className="w-8 h-8 bg-[#003366] rounded-full flex items-center justify-center text-white font-semibold text-sm">{rank}</div>;
    }
  };

  const getRankBadgeColor = (rank: number) => {
    switch (rank) {
      case 1:
        return 'from-yellow-400 to-orange-500';
      case 2:
        return 'from-gray-300 to-gray-500';
      case 3:
        return 'from-orange-400 to-red-500';
      default:
        return 'from-[#003366] to-[#0066CC]';
    }
  };

  const getPointsKey = (tab: string) => {
    switch (tab) {
      case 'daily':
        return 'todayPoints';
      case 'weekly':
        return 'weeklyPoints';
      case 'allTime':
        return 'allTimePoints';
      default:
        return 'points';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-2xl flex items-center justify-center">
            <Trophy className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl text-[#003366] font-Poppins font-semibold">Papan Peringkat</h1>
        <p className="text-gray-600 font-Poppins max-w-2xl mx-auto">
          Lihat posisi Anda dan bersaing dengan siswa lain untuk meraih prestasi terbaik
        </p>
      </div>

      {/* Current User Position */}
      <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-r from-[#003366] to-[#0066CC] text-white">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 bg-white/20 rounded-2xl flex items-center justify-center">
                <span className="text-2xl font-bold">#{currentUser.rank}</span>
              </div>
              <div>
                <h3 className="text-xl font-Poppins font-semibold">Posisi Anda</h3>
                <p className="text-blue-100 font-Poppins">{currentUser.points} total poin</p>
              </div>
            </div>
            <div className="flex gap-2">
              {currentUser.badges.map((badge, index) => (
                <div key={index} className="w-10 h-10 bg-white/20 rounded-xl flex items-center justify-center text-lg">
                  {badge}
                </div>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Leaderboard Tabs */}
      <Tabs value={currentTab} onValueChange={setCurrentTab} className="space-y-6">
        <div className="flex justify-center">
          <TabsList className="bg-white border border-gray-200 rounded-2xl p-1">
            <TabsTrigger value="daily" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              Harian
            </TabsTrigger>
            <TabsTrigger value="weekly" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              Mingguan
            </TabsTrigger>
            <TabsTrigger value="allTime" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              Sepanjang Masa
            </TabsTrigger>
          </TabsList>
        </div>

        {Object.entries(leaderboardData).map(([tabKey, data]) => (
          <TabsContent key={tabKey} value={tabKey} className="space-y-6">
            {/* Top 3 Spotlight */}
            <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 text-center">
                <CardTitle className="text-xl text-[#003366] font-Poppins">🏆 Top 3 {tabKey === 'daily' ? 'Hari Ini' : tabKey === 'weekly' ? 'Minggu Ini' : 'Sepanjang Masa'}</CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <motion.div 
                  className="grid md:grid-cols-3 gap-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ staggerChildren: 0.2 }}
                >
                  {data.slice(0, 3).map((user, index) => (
                    <motion.div 
                      key={index} 
                      className="text-center space-y-4"
                      initial={{ opacity: 0, y: 50, scale: 0.8 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      transition={{ 
                        delay: index * 0.2,
                        type: "spring",
                        stiffness: 300,
                        damping: 20
                      }}
                      whileHover={{ 
                        y: -10,
                        transition: { type: "spring", stiffness: 400 }
                      }}
                    >
                      <div className="relative">
                        <motion.div 
                          className="w-20 h-20 mx-auto rounded-2xl overflow-hidden border-4 border-white shadow-lg"
                          whileHover={{ scale: 1.1, rotateY: 15 }}
                          transition={{ type: "spring", stiffness: 300 }}
                        >
                          <ImageWithFallback
                            src={user.avatar}
                            alt={user.name}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        <motion.div 
                          className={`absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-br ${getRankBadgeColor(user.rank)} rounded-full flex items-center justify-center text-white font-bold text-sm`}
                          animate={{ 
                            rotate: index === 0 ? [0, 360] : 0,
                            scale: index === 0 ? [1, 1.2, 1] : 1
                          }}
                          transition={{ 
                            rotate: { duration: 2, repeat: Infinity, ease: "linear" },
                            scale: { duration: 1.5, repeat: Infinity }
                          }}
                        >
                          {user.rank}
                        </motion.div>
                        {index === 0 && (
                          <motion.div
                            className="absolute -top-6 left-1/2 transform -translate-x-1/2"
                            animate={{ 
                              y: [0, -5, 0],
                              rotate: [0, 5, -5, 0]
                            }}
                            transition={{ duration: 2, repeat: Infinity }}
                          >
                            <Crown className="w-6 h-6 text-yellow-500" />
                          </motion.div>
                        )}
                      </div>
                      
                      <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <h3 className="font-semibold text-[#003366] font-Poppins">{user.name}</h3>
                        <motion.p 
                          className="text-sm text-gray-600 font-Poppins"
                          animate={{ 
                            scale: index === 0 ? [1, 1.05, 1] : 1
                          }}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {user[getPointsKey(tabKey) as keyof typeof user]} poin
                        </motion.p>
                      </motion.div>
                      
                      <motion.div 
                        className="flex justify-center gap-1"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: 0.7 + index * 0.1, staggerChildren: 0.05 }}
                      >
                        {user.badges.slice(0, 3).map((badge, badgeIndex) => (
                          <motion.div 
                            key={badgeIndex} 
                            className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm"
                            initial={{ opacity: 0, rotate: -180 }}
                            animate={{ opacity: 1, rotate: 0 }}
                            transition={{ delay: badgeIndex * 0.1 }}
                            whileHover={{ 
                              scale: 1.2, 
                              rotate: 10,
                              backgroundColor: "#f3f4f6"
                            }}
                          >
                            {badge}
                          </motion.div>
                        ))}
                        {user.badges.length > 3 && (
                          <motion.div 
                            className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-600"
                            whileHover={{ scale: 1.1 }}
                          >
                            +{user.badges.length - 3}
                          </motion.div>
                        )}
                      </motion.div>
                    </motion.div>
                  ))}
                </motion.div>
              </CardContent>
            </Card>

            {/* Full Leaderboard */}
            <Card className="border-0 shadow-lg rounded-2xl">
              <CardHeader>
                <CardTitle className="text-xl text-[#003366] font-Poppins">Peringkat Lengkap</CardTitle>
                <CardDescription className="font-Poppins">
                  Daftar lengkap peringkat {tabKey === 'daily' ? 'harian' : tabKey === 'weekly' ? 'mingguan' : 'sepanjang masa'}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {data.map((user, index) => (
                  <div key={index} className={`flex items-center gap-4 p-4 rounded-2xl transition-all duration-200 ${
                    user.rank <= 3 
                      ? 'bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-200' 
                      : 'bg-gray-50 hover:bg-gray-100'
                  }`}>
                    <div className="flex-shrink-0">
                      {getRankIcon(user.rank)}
                    </div>
                    
                    <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={user.avatar}
                        alt={user.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-[#003366] font-Poppins truncate">{user.name}</h4>
                      <p className="text-sm text-gray-600 font-Poppins">
                        {user[getPointsKey(tabKey) as keyof typeof user]} poin {tabKey !== 'allTime' && `(${user.points} total)`}
                      </p>
                    </div>
                    
                    <div className="flex gap-1 flex-shrink-0">
                      {user.badges.slice(0, 4).map((badge, badgeIndex) => (
                        <div key={badgeIndex} className="w-8 h-8 bg-white rounded-lg flex items-center justify-center text-sm border">
                          {badge}
                        </div>
                      ))}
                      {user.badges.length > 4 && (
                        <div className="w-8 h-8 bg-gray-200 rounded-lg flex items-center justify-center text-xs text-gray-600 border">
                          +{user.badges.length - 4}
                        </div>
                      )}
                    </div>
                    
                    {user.rank <= 3 && (
                      <div className="flex-shrink-0">
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      </div>
                    )}
                  </div>
                ))}
                
                {/* Load More Button */}
                <div className="text-center pt-4">
                  <Button 
                    variant="outline" 
                    className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
                  >
                    Muat Lebih Banyak
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Achievement Tips */}
      <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-br from-blue-50 to-cyan-50">
        <CardHeader>
          <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
            <Zap className="w-6 h-6" />
            Tips Naik Peringkat
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h4 className="font-semibold text-[#003366] font-Poppins">Cara Mendapat Poin:</h4>
              <ul className="space-y-2 text-sm text-gray-600 font-Poppins">
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  Selesaikan soal latihan (+10-25 poin)
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  Ikuti try out (+50-100 poin)
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  Aktif di forum diskusi (+15-30 poin)
                </li>
                <li className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-yellow-500" />
                  Belajar berturut-turut (+bonus 50 poin)
                </li>
              </ul>
            </div>
            <div className="space-y-3">
              <h4 className="font-semibold text-[#003366] font-Poppins">Strategi Jitu:</h4>
              <ul className="space-y-2 text-sm text-gray-600 font-Poppins">
                <li>• Konsistensi belajar setiap hari</li>
                <li>• Fokus pada akurasi, bukan kecepatan</li>
                <li>• Aktif berdiskusi dan membantu teman</li>
                <li>• Ikuti semua tantangan harian</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Leaderboard;