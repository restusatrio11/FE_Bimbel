import React from 'react';
import { Award, BookOpen, Target, Gamepad2, Star, ChevronRight, Users, Trophy, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface LandingPageProps {
  onNavigate: (page: string) => void;
}

const LandingPage = ({ onNavigate }: LandingPageProps) => {
  const features = [
    {
      icon: BookOpen,
      title: 'Bank Soal Lengkap',
      description: 'Ribuan soal TIU, TWK, dan TPA dengan pembahasan detail',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: Target,
      title: 'Simulasi Try Out',
      description: 'Latihan ujian dengan kondisi seperti tes sebenarnya',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: Gamepad2,
      title: 'Sistem Gamifikasi',
      description: 'Kumpulkan poin, badge, dan compete dengan teman',
      color: 'from-green-500 to-emerald-500'
    }
  ];

  const testimonials = [
    {
      name: 'Andi Pratama',
      achievement: 'Lolos STIS 2024',
      message: 'Platform ini sangat membantu persiapan saya. Sistem gamifikasinya membuat belajar jadi menyenangkan!',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Sari Dewi',
      achievement: 'Peringkat 15 Nasional',
      message: 'Bank soal yang lengkap dan forum diskusi yang aktif sangat membantu pemahaman materi.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    {
      name: 'Rio Mahendra',
      achievement: 'Lolos STIS 2024',
      message: 'Try out yang realistic dan leaderboard yang competitive membuat saya lebih termotivasi belajar.',
      rating: 5,
      image: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-sm border-b border-blue-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-xl flex items-center justify-center">
                <Award className="w-6 h-6 text-white" />
              </div>
              <span className="text-xl text-[#003366] font-Poppins font-medium">STIS Academy</span>
            </div>
            <Button 
              onClick={() => onNavigate('dashboard')}
              className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl px-6 font-Poppins"
            >
              Masuk Dashboard
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-[#003366]/5 to-[#66CCFF]/10"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-gradient-to-r from-[#66CCFF] to-[#003366] text-white px-4 py-1 rounded-full font-Poppins">
                  Platform Belajar #1 untuk STIS
                </Badge>
                <h1 className="text-4xl lg:text-6xl text-[#003366] font-Poppins font-semibold leading-tight">
                  Wujudkan Impian
                  <span className="bg-gradient-to-r from-[#003366] to-[#66CCFF] bg-clip-text text-transparent"> Masuk STIS</span>
                </h1>
                <p className="text-lg text-gray-600 font-Poppins">
                  Platform bimbingan belajar online dengan sistem gamifikasi yang membuat persiapan ujian masuk STIS jadi lebih menyenangkan dan efektif.
                </p>
              </div>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  onClick={() => onNavigate('dashboard')}
                  className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white px-8 py-6 rounded-xl text-lg font-Poppins"
                >
                  Mulai Belajar Sekarang
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button 
                  variant="outline"
                  className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white px-8 py-6 rounded-xl text-lg font-Poppins"
                >
                  Lihat Demo
                </Button>
              </div>

              <div className="flex items-center gap-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl text-[#003366] font-Poppins font-semibold">10k+</div>
                  <div className="text-sm text-gray-600 font-Poppins">Siswa Aktif</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-[#003366] font-Poppins font-semibold">95%</div>
                  <div className="text-sm text-gray-600 font-Poppins">Tingkat Kelulusan</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl text-[#003366] font-Poppins font-semibold">5k+</div>
                  <div className="text-sm text-gray-600 font-Poppins">Soal Tersedia</div>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Students studying online"
                  className="w-full h-96 object-cover"
                />
              </div>
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#66CCFF] to-[#003366] rounded-full flex items-center justify-center text-white shadow-lg">
                <Trophy className="w-12 h-12" />
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg">
                <Star className="w-10 h-10" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl text-[#003366] font-Poppins font-semibold mb-4">
              Fitur Unggulan Platform
            </h2>
            <p className="text-lg text-gray-600 font-Poppins max-w-2xl mx-auto">
              Dirancang khusus untuk membantu siswa mencapai target masuk STIS dengan metode pembelajaran yang efektif dan menyenangkan.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <Card key={index} className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl group hover:-translate-y-2">
                  <CardHeader className="text-center pb-4">
                    <div className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-white" />
                    </div>
                    <CardTitle className="text-xl text-[#003366] font-Poppins">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent className="text-center">
                    <CardDescription className="text-gray-600 font-Poppins">
                      {feature.description}
                    </CardDescription>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl text-[#003366] font-Poppins font-semibold mb-4">
              Kata Alumni yang Berhasil
            </h2>
            <p className="text-lg text-gray-600 font-Poppins max-w-2xl mx-auto">
              Dengarkan pengalaman mereka yang telah berhasil lolos STIS dengan bantuan platform kami.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="border-0 shadow-lg rounded-2xl overflow-hidden">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full overflow-hidden mb-4">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg text-[#003366] font-Poppins">{testimonial.name}</CardTitle>
                  <Badge className="bg-gradient-to-r from-[#66CCFF] to-[#003366] text-white font-Poppins">
                    {testimonial.achievement}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-gray-600 font-Poppins italic">"{testimonial.message}"</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#003366] to-[#0066CC]">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl lg:text-4xl text-white font-Poppins font-semibold mb-6">
            Siap Memulai Perjalanan Menuju STIS?
          </h2>
          <p className="text-xl text-blue-100 font-Poppins mb-8">
            Bergabunglah dengan ribuan siswa lain yang telah mempercayai platform kami untuk mencapai impian mereka.
          </p>
          <Button 
            onClick={() => onNavigate('dashboard')}
            className="bg-white text-[#003366] hover:bg-gray-100 px-8 py-6 rounded-xl text-lg font-Poppins"
          >
            Mulai Perjalanan Anda
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#003366] text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-gradient-to-br from-[#66CCFF] to-white rounded-xl flex items-center justify-center">
                  <Award className="w-6 h-6 text-[#003366]" />
                </div>
                <span className="text-xl font-Poppins font-medium">STIS Academy</span>
              </div>
              <p className="text-blue-200 font-Poppins">
                Platform bimbingan belajar terdepan untuk ujian masuk STIS.
              </p>
            </div>
            
            <div>
              <h3 className="font-Poppins font-medium mb-4">Platform</h3>
              <ul className="space-y-2 text-blue-200 font-Poppins">
                <li><a href="#" className="hover:text-white">Bank Soal</a></li>
                <li><a href="#" className="hover:text-white">Try Out</a></li>
                <li><a href="#" className="hover:text-white">Forum</a></li>
                <li><a href="#" className="hover:text-white">Leaderboard</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-Poppins font-medium mb-4">Dukungan</h3>
              <ul className="space-y-2 text-blue-200 font-Poppins">
                <li><a href="#" className="hover:text-white">Bantuan</a></li>
                <li><a href="#" className="hover:text-white">FAQ</a></li>
                <li><a href="#" className="hover:text-white">Kontak</a></li>
                <li><a href="#" className="hover:text-white">Komunitas</a></li>
              </ul>
            </div>
            
            <div>
              <h3 className="font-Poppins font-medium mb-4">Ikuti Kami</h3>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-500 cursor-pointer">
                  <Users className="w-5 h-5" />
                </div>
                <div className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center hover:bg-blue-500 cursor-pointer">
                  <Trophy className="w-5 h-5" />
                </div>
              </div>
            </div>
          </div>
          
          <div className="border-t border-blue-600 mt-8 pt-8 text-center text-blue-200 font-Poppins">
            <p>&copy; 2024 STIS Academy. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;