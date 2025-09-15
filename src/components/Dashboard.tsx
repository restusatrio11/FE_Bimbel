import React from 'react';
import { motion, useSpring, useTransform } from 'motion/react';
import { Trophy, Target, Clock, BookOpen, Award, TrendingUp, Star, Zap, CheckCircle, Users, Crown } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

interface DashboardProps {
  user?: any;
  onNavigate?: (page: string) => void;
  isPremium?: boolean;
  onUpgradeClick?: () => void;
}

const Dashboard = ({ user, onNavigate, isPremium = false, onUpgradeClick }: DashboardProps) => {
  const animatedValue = useSpring(0);
  const displayValue = useTransform(animatedValue, (value) => Math.round(value));

  React.useEffect(() => {
    animatedValue.set(2450);
  }, []);

  const userStats = {
    totalPoints: 2450,
    rank: 12,
    studyStreak: 7,
    completedQuestions: 1250,
    accuracy: 87
  };

  const badges = [
    { name: 'First Steps', icon: '🏃', earned: true, description: 'Menyelesaikan 10 soal pertama' },
    { name: 'Week Warrior', icon: '⚔️', earned: true, description: 'Belajar 7 hari berturut-turut' },
    { name: 'Sharp Shooter', icon: '🎯', earned: true, description: 'Akurasi 85% dalam try out' },
    { name: 'Speed Demon', icon: '⚡', earned: false, description: 'Selesaikan 50 soal dalam 1 hari' },
    { name: 'Master Mind', icon: '🧠', earned: false, description: 'Raih skor 90% dalam semua materi' },
    { name: 'Champion', icon: '👑', earned: false, description: 'Masuk top 10 leaderboard' }
  ];

  const subjects = [
    { name: 'TIU - Tes Intelegensi Umum', progress: 75, questions: 450, color: 'from-blue-500 to-cyan-500' },
    { name: 'TWK - Tes Wawasan Kebangsaan', progress: 60, questions: 380, color: 'from-green-500 to-emerald-500' },
    { name: 'TPA - Tes Potensi Akademik', progress: 45, questions: 420, color: 'from-purple-500 to-pink-500' }
  ];

  const todayChallenge = {
    title: 'Kuasai Logika Matematika',
    description: 'Selesaikan 20 soal TIU bagian logika matematika',
    progress: 12,
    total: 20,
    points: 150,
    timeLeft: '2 jam 15 menit'
  };

  const recentActivities = [
    { action: 'Menyelesaikan', detail: 'Try Out TIU #15', points: '+85 poin', time: '2 jam yang lalu', icon: CheckCircle, color: 'text-green-500' },
    { action: 'Mendapat badge', detail: 'Sharp Shooter', points: '+100 poin', time: '1 hari yang lalu', icon: Award, color: 'text-yellow-500' },
    { action: 'Naik peringkat', detail: 'Posisi #12', points: '+50 poin', time: '2 hari yang lalu', icon: TrendingUp, color: 'text-blue-500' },
    { action: 'Bergabung diskusi', detail: 'Tips Lolos STIS 2024', points: '+25 poin', time: '3 hari yang lalu', icon: Users, color: 'text-purple-500' }
  ];

  return (
    <div className="max-w-7xl mx-auto p-4 sm:p-6 space-y-6 sm:space-y-8">
      {/* Welcome Header */}
      <motion.div 
        className="bg-gradient-to-r from-[#003366] to-[#0066CC] rounded-2xl sm:rounded-3xl p-6 sm:p-8 text-white relative overflow-hidden"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360]
          }}
          transition={{ 
            duration: 8, 
            repeat: Infinity,
            ease: "linear"
          }}
        />
        <motion.div 
          className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"
          animate={{ 
            scale: [1, 0.8, 1],
            x: [0, 10, 0],
            y: [0, -5, 0]
          }}
          transition={{ 
            duration: 6, 
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        <div className="relative z-10">
          <motion.h1 
            className="text-3xl font-Poppins font-semibold mb-2"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            Selamat Datang Kembali! 👋
          </motion.h1>
          <motion.p 
            className="text-blue-100 font-Poppins text-lg mb-6"
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            Siap melanjutkan perjalanan menuju STIS hari ini?
          </motion.p>
          
          {!isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-3 mb-4"
            >
              <Button 
                onClick={onUpgradeClick}
                size="sm"
                className="bg-yellow-500 hover:bg-yellow-600 text-black font-semibold rounded-full px-4 py-2 transform hover:scale-105 transition-all"
              >
                <Crown className="w-4 h-4 mr-1" />
                Upgrade Premium - Rp 20K
              </Button>
              <span className="text-blue-200 text-sm">🚀 Diskon 87%!</span>
            </motion.div>
          )}
          
          {isPremium && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="flex items-center gap-2 mb-4"
            >
              <Badge className="bg-yellow-500 text-black px-3 py-1">
                <Crown className="w-3 h-3 mr-1" />
                Premium Member
              </Badge>
              <span className="text-blue-200 text-sm">✨ Akses penuh semua fitur</span>
            </motion.div>
          )}
          
          <motion.div 
            className="grid grid-cols-2 md:grid-cols-5 gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, staggerChildren: 0.1 }}
          >
            {[
              { icon: Trophy, value: userStats.totalPoints, label: "Total Poin" },
              { icon: TrendingUp, value: `#${userStats.rank}`, label: "Peringkat" },
              { icon: Zap, value: userStats.studyStreak, label: "Hari Beruntun" },
              { icon: CheckCircle, value: userStats.completedQuestions, label: "Soal Selesai" },
              { icon: Target, value: `${userStats.accuracy}%`, label: "Akurasi" }
            ].map((stat, index) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={index}
                  className="bg-white/10 rounded-2xl p-4 text-center"
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + index * 0.1 }}
                  whileHover={{ 
                    scale: 1.05,
                    backgroundColor: "rgba(255,255,255,0.2)"
                  }}
                >
                  <motion.div
                    animate={{ 
                      y: [0, -2, 0],
                      rotate: index === 0 ? [0, 5, -5, 0] : 0
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      delay: index * 0.2
                    }}
                  >
                    <Icon className="w-8 h-8 mx-auto mb-2" />
                  </motion.div>
                  <motion.div 
                    className="text-2xl font-semibold"
                    animate={{ 
                      scale: index === 0 ? [1, 1.1, 1] : 1
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity
                    }}
                  >
                    {stat.value}
                  </motion.div>
                  <div className="text-sm text-blue-200">{stat.label}</div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-3 gap-6 lg:gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Today's Challenge */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                    <Target className="w-6 h-6" />
                    Tantangan Hari Ini
                  </CardTitle>
                  <CardDescription className="font-Poppins">{todayChallenge.description}</CardDescription>
                </div>
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white font-Poppins">
                  +{todayChallenge.points} Poin
                </Badge>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600 font-Poppins">Progress</span>
                  <span className="text-sm text-[#003366] font-Poppins">{todayChallenge.progress}/{todayChallenge.total}</span>
                </div>
                <Progress value={(todayChallenge.progress / todayChallenge.total) * 100} className="h-3 rounded-full" />
              </div>
              
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-sm text-gray-600 font-Poppins">
                  <Clock className="w-4 h-4" />
                  Sisa waktu: {todayChallenge.timeLeft}
                </div>
                <Button className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl font-Poppins">
                  Lanjutkan
                </Button>
              </div>
            </CardContent>
          </Card>

          {/* Subject Progress */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <BookOpen className="w-6 h-6" />
                Progress Pembelajaran
              </CardTitle>
              <CardDescription className="font-Poppins">Lihat kemajuan belajar Anda di setiap mata pelajaran</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {subjects.map((subject, index) => (
                <div key={index} className="space-y-3">
                  <div className="flex justify-between items-center">
                    <h4 className="font-medium text-[#003366] font-Poppins">{subject.name}</h4>
                    <span className="text-sm text-gray-600 font-Poppins">{subject.questions} soal</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <Progress value={subject.progress} className="flex-1 h-3 rounded-full" />
                    <span className="text-sm font-medium text-[#003366] font-Poppins min-w-[3rem]">{subject.progress}%</span>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Recent Activities */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins">Aktivitas Terbaru</CardTitle>
              <CardDescription className="font-Poppins">Lihat pencapaian dan aktivitas Anda</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivities.map((activity, index) => {
                  const Icon = activity.icon;
                  return (
                    <div key={index} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                      <div className={`w-10 h-10 rounded-full bg-white flex items-center justify-center ${activity.color}`}>
                        <Icon className="w-5 h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="font-medium text-[#003366] font-Poppins">
                          {activity.action} {activity.detail}
                        </div>
                        <div className="text-sm text-gray-600 font-Poppins">{activity.time}</div>
                      </div>
                      <div className="text-sm font-medium text-green-600 font-Poppins">
                        {activity.points}
                      </div>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
          {/* Badges Collection */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <Award className="w-6 h-6" />
                Koleksi Badge
              </CardTitle>
              <CardDescription className="font-Poppins">Kumpulkan semua achievement</CardDescription>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="grid grid-cols-3 gap-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ staggerChildren: 0.1 }}
              >
                {badges.map((badge, index) => (
                  <motion.div
                    key={index}
                    className={`p-3 rounded-xl text-center transition-all duration-200 cursor-pointer ${
                      badge.earned 
                        ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border border-yellow-300' 
                        : 'bg-gray-100 border border-gray-200 grayscale'
                    }`}
                    initial={{ opacity: 0, scale: 0.8, rotateY: -90 }}
                    animate={{ 
                      opacity: 1, 
                      scale: 1,
                      rotateY: 0
                    }}
                    transition={{ 
                      delay: index * 0.1,
                      type: "spring",
                      stiffness: 300
                    }}
                    whileHover={{ 
                      scale: badge.earned ? 1.1 : 0.95,
                      rotateY: badge.earned ? 10 : 0,
                      transition: { type: "spring", stiffness: 400 }
                    }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <motion.div 
                      className="text-2xl mb-1"
                      animate={badge.earned ? { 
                        rotate: [0, 10, -10, 0],
                        scale: [1, 1.2, 1]
                      } : {}}
                      transition={badge.earned ? { 
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5
                      } : {}}
                    >
                      {badge.icon}
                    </motion.div>
                    <div className="text-xs text-[#003366] font-Poppins font-medium">{badge.name}</div>
                  </motion.div>
                ))}
              </motion.div>
              <Button 
                variant="outline" 
                className="w-full mt-4 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
              >
                Lihat Semua Badge
              </Button>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins">Aksi Cepat</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white rounded-xl font-Poppins">
                <BookOpen className="w-4 h-4 mr-2" />
                Latihan Soal
              </Button>
              <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-Poppins">
                <Target className="w-4 h-4 mr-2" />
                Try Out
              </Button>
              <Button className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-Poppins">
                <Users className="w-4 h-4 mr-2" />
                Forum Diskusi
              </Button>
            </CardContent>
          </Card>

          {/* Premium Upgrade Section */}
          {!isPremium && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-2 border-yellow-300 shadow-xl rounded-2xl bg-gradient-to-br from-yellow-50 to-orange-50 relative overflow-hidden">
                <motion.div 
                  className="absolute top-0 right-0 w-20 h-20 bg-yellow-200/30 rounded-full -translate-y-10 translate-x-10"
                  animate={{ 
                    rotate: [0, 360],
                    scale: [1, 1.1, 1]
                  }}
                  transition={{ 
                    duration: 8, 
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
                <CardHeader className="relative z-10">
                  <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                    <motion.div
                      animate={{ 
                        rotate: [0, -10, 10, -10, 0],
                        scale: [1, 1.1, 1]
                      }}
                      transition={{ 
                        duration: 2,
                        repeat: Infinity,
                        repeatDelay: 3
                      }}
                    >
                      <Crown className="w-6 h-6 text-yellow-500" />
                    </motion.div>
                    Upgrade Premium
                  </CardTitle>
                </CardHeader>
                <CardContent className="relative z-10 space-y-4">
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm text-[#003366]">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>10,000+ soal latihan</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#003366]">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Try out unlimited</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#003366]">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Bimbingan mentor expert</span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-[#003366]">
                      <CheckCircle className="w-4 h-4 text-green-500" />
                      <span>Analisis performa detail</span>
                    </div>
                  </div>
                  
                  <div className="bg-white/70 p-3 rounded-xl text-center">
                    <div className="text-sm text-gray-600 line-through">Rp 150.000</div>
                    <div className="text-2xl font-bold text-[#003366]">Rp 20.000</div>
                    <div className="text-xs text-green-600">Hemat 87%! 🎉</div>
                  </div>
                  
                  <Button 
                    onClick={onUpgradeClick}
                    className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white rounded-xl font-Poppins transform hover:scale-105 transition-all"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade Sekarang
                  </Button>
                  
                  <p className="text-xs text-center text-gray-600">
                    Akses seumur hidup • Garansi 30 hari
                  </p>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Premium Status */}
          {isPremium && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3 }}
            >
              <Card className="border-2 border-yellow-300 shadow-xl rounded-2xl bg-gradient-to-br from-yellow-50 to-orange-50">
                <CardContent className="p-6 text-center">
                  <motion.div
                    animate={{ 
                      rotate: [0, -5, 5, -5, 0],
                      scale: [1, 1.1, 1]
                    }}
                    transition={{ 
                      duration: 2,
                      repeat: Infinity,
                      repeatDelay: 4
                    }}
                  >
                    <Crown className="w-12 h-12 text-yellow-500 mx-auto mb-3" />
                  </motion.div>
                  <h3 className="text-lg font-semibold text-[#003366] font-Poppins mb-2">
                    Member Premium
                  </h3>
                  <p className="text-sm text-gray-600 font-Poppins mb-4">
                    Selamat! Anda memiliki akses penuh ke semua fitur premium
                  </p>
                  <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
                    ✨ Akses Unlimited
                  </Badge>
                </CardContent>
              </Card>
            </motion.div>
          )}

          {/* Leaderboard Preview */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
                <Trophy className="w-6 h-6" />
                Top Peringkat
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex items-center gap-3 p-2 bg-gradient-to-r from-yellow-100 to-orange-100 rounded-xl">
                  <div className="w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-semibold">1</div>
                  <div className="flex-1">
                    <div className="font-medium text-[#003366] font-Poppins">Ahmad Rizki</div>
                    <div className="text-sm text-gray-600 font-Poppins">3,250 poin</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-gray-100 rounded-xl">
                  <div className="w-8 h-8 bg-gray-400 rounded-full flex items-center justify-center text-white font-semibold">2</div>
                  <div className="flex-1">
                    <div className="font-medium text-[#003366] font-Poppins">Sari Indah</div>
                    <div className="text-sm text-gray-600 font-Poppins">2,890 poin</div>
                  </div>
                </div>
                <div className="flex items-center gap-3 p-2 bg-orange-100 rounded-xl">
                  <div className="w-8 h-8 bg-orange-400 rounded-full flex items-center justify-center text-white font-semibold">3</div>
                  <div className="flex-1">
                    <div className="font-medium text-[#003366] font-Poppins">Budi Santoso</div>
                    <div className="text-sm text-gray-600 font-Poppins">2,670 poin</div>
                  </div>
                </div>
              </div>
              <Button 
                variant="outline" 
                className="w-full mt-4 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
              >
                Lihat Leaderboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;