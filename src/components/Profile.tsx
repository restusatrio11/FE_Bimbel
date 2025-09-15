import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { User, Award, ShoppingBag, Settings, Trophy, Star, Crown, Zap, Edit3, Calendar, Target } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

const Profile = () => {
  const [selectedShopItem, setSelectedShopItem] = useState<string | null>(null);

  const userProfile = {
    name: 'Anda',
    email: 'anda@email.com',
    joinDate: 'Bergabung sejak Januari 2024',
    totalPoints: 2450,
    currentRank: 12,
    studyStreak: 7,
    totalStudyDays: 45,
    averageScore: 85,
    avatar: 'https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    currentFrame: 'default',
    currentTheme: 'blue'
  };

  const earnedBadges = [
    { id: 'first-steps', name: 'First Steps', icon: '🏃', description: 'Menyelesaikan 10 soal pertama', rarity: 'common', dateEarned: '15 Jan 2024' },
    { id: 'week-warrior', name: 'Week Warrior', icon: '⚔️', description: 'Belajar 7 hari berturut-turut', rarity: 'common', dateEarned: '22 Jan 2024' },
    { id: 'sharp-shooter', name: 'Sharp Shooter', icon: '🎯', description: 'Akurasi 85% dalam try out', rarity: 'rare', dateEarned: '1 Feb 2024' },
    { id: 'knowledge-seeker', name: 'Knowledge Seeker', icon: '📚', description: 'Selesaikan 100 soal', rarity: 'common', dateEarned: '5 Feb 2024' },
    { id: 'forum-helper', name: 'Forum Helper', icon: '🤝', description: 'Membantu 10 teman di forum', rarity: 'rare', dateEarned: '10 Feb 2024' },
    { id: 'consistency-king', name: 'Consistency King', icon: '👑', description: 'Belajar 30 hari berturut-turut', rarity: 'epic', dateEarned: '20 Feb 2024' }
  ];

  const unlockedBadges = [
    { id: 'speed-demon', name: 'Speed Demon', icon: '⚡', description: 'Selesaikan 50 soal dalam 1 hari', rarity: 'rare', pointsNeeded: 500 },
    { id: 'master-mind', name: 'Master Mind', icon: '🧠', description: 'Raih skor 90% dalam semua materi', rarity: 'epic', pointsNeeded: 800 },
    { id: 'champion', name: 'Champion', icon: '🏆', description: 'Masuk top 10 leaderboard', rarity: 'legendary', pointsNeeded: 1200 },
    { id: 'perfect-score', name: 'Perfect Score', icon: '💯', description: 'Raih skor 100% dalam try out', rarity: 'legendary', pointsNeeded: 1500 }
  ];

  const shopItems = [
    {
      id: 'avatar-1',
      name: 'Avatar Graduan',
      type: 'avatar',
      price: 150,
      image: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Avatar dengan topi wisuda',
      rarity: 'rare'
    },
    {
      id: 'avatar-2',
      name: 'Avatar Mahasiswa',
      type: 'avatar',
      price: 100,
      image: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      description: 'Avatar bergaya mahasiswa',
      rarity: 'common'
    },
    {
      id: 'frame-gold',
      name: 'Bingkai Emas',
      type: 'frame',
      price: 300,
      preview: 'border-4 border-yellow-400',
      description: 'Bingkai profil berwarna emas',
      rarity: 'epic'
    },
    {
      id: 'frame-diamond',
      name: 'Bingkai Berlian',
      type: 'frame',
      price: 500,
      preview: 'border-4 border-purple-400',
      description: 'Bingkai profil berlian eksklusif',
      rarity: 'legendary'
    },
    {
      id: 'theme-dark',
      name: 'Tema Gelap',
      type: 'theme',
      price: 200,
      preview: 'bg-gray-800 text-white',
      description: 'Tema antarmuka gelap',
      rarity: 'rare'
    },
    {
      id: 'theme-rainbow',
      name: 'Tema Pelangi',
      type: 'theme',
      price: 400,
      preview: 'bg-gradient-to-r from-purple-400 to-pink-400',
      description: 'Tema dengan gradasi warna',
      rarity: 'epic'
    }
  ];

  const stats = [
    { label: 'Total Poin', value: userProfile.totalPoints, icon: Trophy, color: 'text-yellow-500' },
    { label: 'Peringkat', value: `#${userProfile.currentRank}`, icon: Crown, color: 'text-purple-500' },
    { label: 'Streak Belajar', value: `${userProfile.studyStreak} hari`, icon: Zap, color: 'text-orange-500' },
    { label: 'Rata-rata Skor', value: `${userProfile.averageScore}%`, icon: Target, color: 'text-green-500' }
  ];

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'border-gray-300 bg-gray-50';
      case 'rare': return 'border-blue-300 bg-blue-50';
      case 'epic': return 'border-purple-300 bg-purple-50';
      case 'legendary': return 'border-yellow-300 bg-yellow-50';
      default: return 'border-gray-300 bg-gray-50';
    }
  };

  const getRarityBadgeColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'bg-gray-100 text-gray-700';
      case 'rare': return 'bg-blue-100 text-blue-700';
      case 'epic': return 'bg-purple-100 text-purple-700';
      case 'legendary': return 'bg-yellow-100 text-yellow-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Profile Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <Card className="border-0 shadow-lg rounded-2xl overflow-hidden">
          <motion.div 
            className="bg-gradient-to-r from-[#003366] to-[#0066CC] p-8 text-white relative overflow-hidden"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <motion.div 
              className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                duration: 15, 
                repeat: Infinity,
                ease: "linear"
              }}
            />
            <div className="relative z-10">
              <div className="flex items-center gap-6">
                <motion.div 
                  className={`w-24 h-24 rounded-2xl overflow-hidden ${userProfile.currentFrame !== 'default' ? 'border-4 border-yellow-400' : ''}`}
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{ delay: 0.4, type: "spring", stiffness: 200 }}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                >
                  <ImageWithFallback
                    src={userProfile.avatar}
                    alt={userProfile.name}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
                <motion.div 
                  className="flex-1"
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                >
                  <h1 className="text-3xl font-Poppins font-semibold mb-2">{userProfile.name}</h1>
                  <p className="text-blue-100 font-Poppins mb-1">{userProfile.email}</p>
                  <p className="text-blue-200 font-Poppins text-sm">{userProfile.joinDate}</p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.8 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Button
                    variant="secondary"
                    className="bg-white/20 hover:bg-white/30 text-white border-0 rounded-xl font-Poppins"
                  >
                    <Edit3 className="w-4 h-4 mr-2" />
                    Edit Profil
                  </Button>
                </motion.div>
              </div>
            </div>
          </motion.div>
        
          <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                  <Icon className={`w-8 h-8 mx-auto mb-2 ${stat.color}`} />
                  <div className="text-2xl text-[#003366] font-Poppins font-semibold">{stat.value}</div>
                  <div className="text-sm text-gray-600 font-Poppins">{stat.label}</div>
                </div>
              );
            })}
          </div>
        </CardContent>
        </Card>
      </motion.div>

      {/* Main Content */}
      <Tabs defaultValue="badges" className="space-y-6">
        <div className="flex justify-center">
          <TabsList className="bg-white border border-gray-200 rounded-2xl p-1">
            <TabsTrigger value="badges" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              🏆 Koleksi Badge
            </TabsTrigger>
            <TabsTrigger value="shop" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              🛍️ Toko Poin
            </TabsTrigger>
            <TabsTrigger value="achievements" className="rounded-xl font-Poppins data-[state=active]:bg-[#003366] data-[state=active]:text-white">
              📊 Pencapaian
            </TabsTrigger>
          </TabsList>
        </div>

        <TabsContent value="badges" className="space-y-6">
          {/* Earned Badges */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <Award className="w-6 h-6" />
                Badge yang Diraih ({earnedBadges.length})
              </CardTitle>
              <CardDescription className="font-Poppins">
                Koleksi pencapaian yang telah Anda raih selama belajar
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
                {earnedBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border-2 transition-all duration-200 hover:scale-105 ${getRarityColor(badge.rarity)}`}
                  >
                    <div className="text-center space-y-3">
                      <div className="text-4xl">{badge.icon}</div>
                      <div>
                        <h3 className="font-semibold text-[#003366] font-Poppins">{badge.name}</h3>
                        <p className="text-sm text-gray-600 font-Poppins">{badge.description}</p>
                      </div>
                      <div className="space-y-2">
                        <Badge className={`${getRarityBadgeColor(badge.rarity)} capitalize font-Poppins`}>
                          {badge.rarity}
                        </Badge>
                        <div className="text-xs text-gray-500 font-Poppins flex items-center justify-center gap-1">
                          <Calendar className="w-3 h-3" />
                          {badge.dateEarned}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Locked Badges */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <Star className="w-6 h-6" />
                Badge Selanjutnya
              </CardTitle>
              <CardDescription className="font-Poppins">
                Target pencapaian yang bisa Anda raih
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
                {unlockedBadges.map((badge) => (
                  <div
                    key={badge.id}
                    className={`p-4 rounded-xl border-2 grayscale opacity-70 hover:opacity-100 transition-all duration-200 ${getRarityColor(badge.rarity)}`}
                  >
                    <div className="text-center space-y-3">
                      <div className="text-4xl">{badge.icon}</div>
                      <div>
                        <h3 className="font-semibold text-[#003366] font-Poppins">{badge.name}</h3>
                        <p className="text-sm text-gray-600 font-Poppins">{badge.description}</p>
                      </div>
                      <div className="space-y-2">
                        <Badge className={`${getRarityBadgeColor(badge.rarity)} capitalize font-Poppins`}>
                          {badge.rarity}
                        </Badge>
                        <div className="text-xs text-gray-600 font-Poppins">
                          Perlu {badge.pointsNeeded} poin lagi
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="shop" className="space-y-6">
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                    <ShoppingBag className="w-6 h-6" />
                    Toko Poin
                  </CardTitle>
                  <CardDescription className="font-Poppins">
                    Tukarkan poin Anda dengan item eksklusif
                  </CardDescription>
                </div>
                <div className="bg-gradient-to-r from-[#66CCFF]/20 to-[#003366]/20 px-4 py-2 rounded-xl">
                  <span className="text-[#003366] font-Poppins font-semibold">{userProfile.totalPoints} Poin</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {shopItems.map((item) => (
                  <Card
                    key={item.id}
                    className={`border-2 rounded-xl overflow-hidden hover:shadow-lg transition-all duration-200 cursor-pointer ${getRarityColor(item.rarity)}`}
                    onClick={() => setSelectedShopItem(item.id)}
                  >
                    <CardContent className="p-4 space-y-4">
                      <div className="text-center">
                        {item.type === 'avatar' ? (
                          <div className="w-16 h-16 mx-auto rounded-xl overflow-hidden">
                            <ImageWithFallback
                              src={item.image!}
                              alt={item.name}
                              className="w-full h-full object-cover"
                            />
                          </div>
                        ) : item.type === 'frame' ? (
                          <div className={`w-16 h-16 mx-auto rounded-xl ${item.preview} flex items-center justify-center`}>
                            <User className="w-8 h-8 text-gray-400" />
                          </div>
                        ) : (
                          <div className={`w-16 h-16 mx-auto rounded-xl ${item.preview} flex items-center justify-center`}>
                            <Settings className="w-8 h-8 text-white" />
                          </div>
                        )}
                      </div>
                      
                      <div className="text-center space-y-2">
                        <h3 className="font-semibold text-[#003366] font-Poppins">{item.name}</h3>
                        <p className="text-sm text-gray-600 font-Poppins">{item.description}</p>
                        <Badge className={`${getRarityBadgeColor(item.rarity)} capitalize font-Poppins`}>
                          {item.rarity}
                        </Badge>
                      </div>
                      
                      <div className="text-center">
                        <div className="text-xl text-[#003366] font-Poppins font-semibold mb-2">
                          {item.price} Poin
                        </div>
                        <Button
                          className="w-full bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl font-Poppins"
                          disabled={userProfile.totalPoints < item.price}
                        >
                          {userProfile.totalPoints >= item.price ? 'Beli Sekarang' : 'Poin Tidak Cukup'}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="achievements" className="space-y-6">
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <Trophy className="w-6 h-6" />
                Pencapaian & Statistik
              </CardTitle>
              <CardDescription className="font-Poppins">
                Ringkasan performa dan pencapaian Anda
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h3 className="font-semibold text-[#003366] font-Poppins">Progress Belajar</h3>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600 font-Poppins">TIU - Tes Intelegensi Umum</span>
                        <span className="text-sm text-[#003366] font-Poppins">75%</span>
                      </div>
                      <Progress value={75} className="h-2 rounded-full" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600 font-Poppins">TWK - Tes Wawasan Kebangsaan</span>
                        <span className="text-sm text-[#003366] font-Poppins">60%</span>
                      </div>
                      <Progress value={60} className="h-2 rounded-full" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-1">
                        <span className="text-sm text-gray-600 font-Poppins">TPA - Tes Potensi Akademik</span>
                        <span className="text-sm text-[#003366] font-Poppins">45%</span>
                      </div>
                      <Progress value={45} className="h-2 rounded-full" />
                    </div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <h3 className="font-semibold text-[#003366] font-Poppins">Aktivitas Bulan Ini</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="text-center p-3 bg-blue-50 rounded-xl">
                      <div className="text-2xl text-[#003366] font-Poppins font-semibold">156</div>
                      <div className="text-sm text-gray-600 font-Poppins">Soal Selesai</div>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-xl">
                      <div className="text-2xl text-[#003366] font-Poppins font-semibold">28</div>
                      <div className="text-sm text-gray-600 font-Poppins">Hari Aktif</div>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-xl">
                      <div className="text-2xl text-[#003366] font-Poppins font-semibold">3</div>
                      <div className="text-sm text-gray-600 font-Poppins">Try Out</div>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-xl">
                      <div className="text-2xl text-[#003366] font-Poppins font-semibold">12</div>
                      <div className="text-sm text-gray-600 font-Poppins">Forum Posts</div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-r from-blue-50 to-cyan-50 p-6 rounded-xl">
                <h3 className="font-semibold text-[#003366] font-Poppins mb-4">Milestone Berikutnya</h3>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-700 font-Poppins">Target peringkat #10</span>
                    <span className="text-[#003366] font-Poppins">Perlu 550 poin lagi</span>
                  </div>
                  <Progress value={82} className="h-3 rounded-full" />
                  <div className="text-sm text-gray-600 font-Poppins">
                    Anda sangat dekat! Terus belajar untuk mencapai target.
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Profile;