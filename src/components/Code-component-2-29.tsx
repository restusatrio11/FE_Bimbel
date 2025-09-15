import React from 'react';
import { Trophy, Target, Clock, BookOpen, Award, TrendingUp, Star, Zap, CheckCircle, Users } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Badge } from './ui/badge';

const Dashboard = () => {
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
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Welcome Header */}
      <div className="bg-gradient-to-r from-[#003366] to-[#0066CC] rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-16 translate-x-16"></div>
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-white/10 rounded-full translate-y-12 -translate-x-12"></div>
        <div className="relative z-10">
          <h1 className="text-3xl font-Poppins font-semibold mb-2">Selamat Datang Kembali! 👋</h1>
          <p className="text-blue-100 font-Poppins text-lg mb-6">Siap melanjutkan perjalanan menuju STIS hari ini?</p>
          
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <Trophy className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-semibold">{userStats.totalPoints}</div>
              <div className="text-sm text-blue-200">Total Poin</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <TrendingUp className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-semibold">#{userStats.rank}</div>
              <div className="text-sm text-blue-200">Peringkat</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <Zap className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-semibold">{userStats.studyStreak}</div>
              <div className="text-sm text-blue-200">Hari Beruntun</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <CheckCircle className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-semibold">{userStats.completedQuestions}</div>
              <div className="text-sm text-blue-200">Soal Selesai</div>
            </div>
            <div className="bg-white/10 rounded-2xl p-4 text-center">
              <Target className="w-8 h-8 mx-auto mb-2" />
              <div className="text-2xl font-semibold">{userStats.accuracy}%</div>
              <div className="text-sm text-blue-200">Akurasi</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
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
              <div className="grid grid-cols-3 gap-3">
                {badges.map((badge, index) => (
                  <div
                    key={index}
                    className={`p-3 rounded-xl text-center transition-all duration-200 ${
                      badge.earned 
                        ? 'bg-gradient-to-br from-yellow-100 to-orange-100 border border-yellow-300' 
                        : 'bg-gray-100 border border-gray-200 grayscale'
                    }`}
                  >
                    <div className="text-2xl mb-1">{badge.icon}</div>
                    <div className="text-xs text-[#003366] font-Poppins font-medium">{badge.name}</div>
                  </div>
                ))}
              </div>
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