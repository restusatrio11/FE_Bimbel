import React from "react";
import { motion, useScroll, useTransform } from "motion/react";
import {
  Award,
  BookOpen,
  Target,
  Gamepad2,
  Star,
  ChevronRight,
  Users,
  Trophy,
  Clock,
} from "lucide-react";
import { Button } from "./ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Badge } from "./ui/badge";
import { ImageWithFallback } from "./figma/ImageWithFallback";

interface LandingPageProps {
  onNavigate: (page: string) => void;
  onLogin: () => void;
  isAuthenticated?: boolean;
}

const LandingPage = ({
  onNavigate,
  onLogin,
  isAuthenticated,
}: LandingPageProps) => {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const features = [
    {
      icon: BookOpen,
      title: "Bank Soal Lengkap",
      description: "Ribuan soal TIU, TWK, dan TPA dengan pembahasan detail",
      color: "from-blue-500 to-cyan-500",
    },
    {
      icon: Target,
      title: "Simulasi Try Out",
      description: "Latihan ujian dengan kondisi seperti tes sebenarnya",
      color: "from-purple-500 to-pink-500",
    },
    {
      icon: Gamepad2,
      title: "Sistem Gamifikasi",
      description: "Kumpulkan poin, badge, dan compete dengan teman",
      color: "from-green-500 to-emerald-500",
    },
  ];

  const testimonials = [
    {
      name: "Andi Pratama",
      achievement: "Lolos STIS 2024",
      message:
        "Platform ini sangat membantu persiapan saya. Sistem gamifikasinya membuat belajar jadi menyenangkan!",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Sari Dewi",
      achievement: "Peringkat 15 Nasional",
      message:
        "Bank soal yang lengkap dan forum diskusi yang aktif sangat membantu pemahaman materi.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080",
    },
    {
      name: "Rio Mahendra",
      achievement: "Lolos STIS 2024",
      message:
        "Try out yang realistic dan leaderboard yang competitive membuat saya lebih termotivasi belajar.",
      rating: 5,
      image:
        "https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080",
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Header */}
      <motion.header
        className="bg-white/80 backdrop-blur-sm border-b border-blue-100"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <motion.div
              className="flex items-center gap-3"
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2, duration: 0.6 }}
            >
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-xl flex items-center justify-center"
                whileHover={{ scale: 1.1, rotate: 10 }}
                whileTap={{ scale: 0.9 }}
              >
                <Award className="w-6 h-6 text-white" />
              </motion.div>
              <span className="text-xl text-[#003366] font-Poppins font-medium">
                STIS Academy
              </span>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4, duration: 0.6 }}
              className="flex gap-3"
            >
              <Button
                onClick={() => {
                  if (isAuthenticated) onNavigate("dashboard");
                  else onLogin();
                }}
                className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl px-6 font-Poppins"
              >
                {isAuthenticated ? "Masuk Dashboard" : "Masuk / Daftar"}
              </Button>
            </motion.div>
          </div>
        </div>
      </motion.header>

      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-[#003366]/5 to-[#66CCFF]/10"
          style={{ y, opacity }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              className="space-y-8"
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <Badge className="bg-gradient-to-r from-[#66CCFF] to-[#003366] text-white px-4 py-1 rounded-full font-Poppins">
                    Platform Belajar #1 untuk STIS
                  </Badge>
                </motion.div>
                <motion.h1
                  className="text-4xl lg:text-6xl text-[#003366] font-Poppins font-semibold leading-tight"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.6, duration: 0.8 }}
                >
                  Wujudkan Impian
                  <motion.span
                    className="bg-gradient-to-r from-[#003366] to-[#66CCFF] bg-clip-text text-transparent"
                    animate={{
                      backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
                    }}
                    transition={{ duration: 3, repeat: Infinity }}
                  >
                    Masuk STIS
                  </motion.span>
                </motion.h1>
                <motion.p
                  className="text-lg text-gray-600 font-Poppins"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 }}
                >
                  Platform bimbingan belajar online dengan sistem gamifikasi
                  yang membuat persiapan ujian masuk STIS jadi lebih
                  menyenangkan dan efektif.
                </motion.p>
              </div>

              <motion.div
                className="flex flex-col sm:flex-row gap-4"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1, duration: 0.6 }}
              >
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    onClick={() => {
                      if (isAuthenticated) onNavigate("dashboard");
                      else onLogin();
                    }}
                    className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white px-8 py-6 rounded-xl text-lg font-Poppins"
                  >
                    {isAuthenticated
                      ? "Lihat Dashboard"
                      : "Mulai Belajar Sekarang"}

                    <motion.div
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      <ChevronRight className="w-5 h-5 ml-2" />
                    </motion.div>
                  </Button>
                </motion.div>
                {/* <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Button
                    variant="outline"
                    className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white px-8 py-6 rounded-xl text-lg font-Poppins"
                  >
                    Lihat Demo
                  </Button>
                </motion.div> */}
              </motion.div>

              <motion.div
                className="flex items-center gap-8 pt-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, staggerChildren: 0.1 }}
              >
                {[
                  { value: "10k+", label: "Siswa Aktif" },
                  { value: "95%", label: "Tingkat Kelulusan" },
                  { value: "5k+", label: "Soal Tersedia" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    className="text-center"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 + index * 0.1 }}
                    whileHover={{ scale: 1.1 }}
                  >
                    <motion.div
                      className="text-2xl text-[#003366] font-Poppins font-semibold"
                      animate={{ scale: [1, 1.1, 1] }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        delay: index * 0.5,
                      }}
                    >
                      {stat.value}
                    </motion.div>
                    <div className="text-sm text-gray-600 font-Poppins">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
            >
              <motion.div
                className="relative z-10 rounded-3xl overflow-hidden shadow-2xl"
                whileHover={{ scale: 1.02, rotateY: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Students studying online"
                  className="w-full h-96 object-cover"
                />
              </motion.div>
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-br from-[#66CCFF] to-[#003366] rounded-full flex items-center justify-center text-white shadow-lg"
                animate={{
                  rotate: 360,
                  scale: [1, 1.1, 1],
                }}
                transition={{
                  rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity },
                }}
                whileHover={{ scale: 1.2 }}
              >
                <Trophy className="w-12 h-12" />
              </motion.div>
              <motion.div
                className="absolute -bottom-4 -left-4 w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white shadow-lg"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 10, -10, 0],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                whileHover={{ scale: 1.2 }}
              >
                <Star className="w-10 h-10" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.h2
              className="text-3xl lg:text-4xl text-[#003366] font-Poppins font-semibold mb-4"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              Akses Premium Hanya 20K
            </motion.h2>
            <motion.p
              className="text-lg text-gray-600 font-Poppins"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
            >
              Dapatkan akses unlimited ke semua fitur platform dengan harga yang
              sangat terjangkau
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="relative"
          >
            <Card className="border-0 shadow-2xl rounded-3xl overflow-hidden bg-gradient-to-br from-white to-blue-50">
              <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full font-Poppins">
                  🔥 Promo Terbatas
                </Badge>
              </div>

              <CardHeader className="text-center pt-12 pb-8">
                <motion.div
                  className="text-6xl font-bold text-[#003366] font-Poppins mb-2"
                  animate={{ scale: [1, 1.05, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  Rp 20.000
                </motion.div>
                <p className="text-gray-600 font-Poppins">Akses selamanya</p>
              </CardHeader>

              <CardContent className="px-8 pb-8">
                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-4">
                    <h4 className="font-semibold text-[#003366] font-Poppins mb-3">
                      Fitur Pembelajaran:
                    </h4>
                    {[
                      "Bank soal lengkap TIU, TWK, TPA",
                      "Pembahasan detail setiap soal",
                      "Try out unlimited dengan timer",
                      "Video pembelajaran eksklusif",
                      "Modul PDF downloadable",
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.5 + index * 0.1 }}
                      >
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-Poppins">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <h4 className="font-semibold text-[#003366] font-Poppins mb-3">
                      Fitur Gamifikasi:
                    </h4>
                    {[
                      "Sistem poin dan level",
                      "Badge achievements",
                      "Leaderboard nasional",
                      "Daily challenges",
                      "Reward store eksklusif",
                    ].map((feature, index) => (
                      <motion.div
                        key={index}
                        className="flex items-center gap-3"
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: 0.7 + index * 0.1 }}
                      >
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <svg
                            className="w-4 h-4 text-white"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M5 13l4 4L19 7"
                            />
                          </svg>
                        </div>
                        <span className="text-gray-700 font-Poppins">
                          {feature}
                        </span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <motion.div
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 1.2 }}
                >
                  <Button
                    onClick={onLogin}
                    className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white px-8 py-4 rounded-xl text-lg font-Poppins w-full md:w-auto"
                  >
                    Upgrade ke Premium Sekarang
                    <ChevronRight className="w-5 h-5 ml-2" />
                  </Button>
                  <p className="text-sm text-gray-500 font-Poppins mt-3">
                    💳 Pembayaran aman melalui berbagai metode
                  </p>
                </motion.div>
              </CardContent>
            </Card>
          </motion.div>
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
              Dirancang khusus untuk membantu siswa mencapai target masuk STIS
              dengan metode pembelajaran yang efektif dan menyenangkan.
            </p>
          </div>

          <motion.div
            className="grid md:grid-cols-3 gap-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ staggerChildren: 0.2 }}
          >
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2, duration: 0.6 }}
                  whileHover={{
                    y: -10,
                    transition: { type: "spring", stiffness: 300 },
                  }}
                >
                  <Card className="border-0 shadow-lg hover:shadow-xl transition-all duration-300 rounded-2xl group h-full">
                    <CardHeader className="text-center pb-4">
                      <motion.div
                        className={`w-16 h-16 mx-auto rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-4`}
                        whileHover={{
                          scale: 1.2,
                          rotate: 10,
                          transition: { type: "spring", stiffness: 400 },
                        }}
                        animate={{
                          rotate: [0, 5, -5, 0],
                        }}
                        transition={{
                          duration: 4,
                          repeat: Infinity,
                          delay: index * 0.5,
                        }}
                      >
                        <Icon className="w-8 h-8 text-white" />
                      </motion.div>
                      <CardTitle className="text-xl text-[#003366] font-Poppins">
                        {feature.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="text-center">
                      <CardDescription className="text-gray-600 font-Poppins">
                        {feature.description}
                      </CardDescription>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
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
              Dengarkan pengalaman mereka yang telah berhasil lolos STIS dengan
              bantuan platform kami.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card
                key={index}
                className="border-0 shadow-lg rounded-2xl overflow-hidden"
              >
                <CardHeader className="text-center">
                  <div className="w-16 h-16 mx-auto rounded-full overflow-hidden mb-4">
                    <ImageWithFallback
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <CardTitle className="text-lg text-[#003366] font-Poppins">
                    {testimonial.name}
                  </CardTitle>
                  <Badge className="bg-gradient-to-r from-[#66CCFF] to-[#003366] text-white font-Poppins">
                    {testimonial.achievement}
                  </Badge>
                </CardHeader>
                <CardContent className="text-center">
                  <div className="flex justify-center mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-5 h-5 text-yellow-400 fill-current"
                      />
                    ))}
                  </div>
                  <p className="text-gray-600 font-Poppins italic">
                    "{testimonial.message}"
                  </p>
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
            Bergabunglah dengan ribuan siswa lain yang telah mempercayai
            platform kami untuk mencapai impian mereka.
          </p>
          <Button
            onClick={() => {
              if (isAuthenticated) onNavigate("dashboard");
              else onLogin();
            }}
            className="bg-white text-[#003366] hover:bg-gray-100 px-8 py-6 rounded-xl text-lg font-Poppins"
          >
             {isAuthenticated
                      ? "Lihat Dashboard"
                      : "Mulai Perjalanan Anda"}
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
                <span className="text-xl font-Poppins font-medium">
                  STIS Academy
                </span>
              </div>
              <p className="text-blue-200 font-Poppins">
                Platform bimbingan belajar terdepan untuk ujian masuk STIS.
              </p>
            </div>

            <div>
              <h3 className="font-Poppins font-medium mb-4">Platform</h3>
              <ul className="space-y-2 text-blue-200 font-Poppins">
                <li>
                  <a href="#" className="hover:text-white">
                    Bank Soal
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Try Out
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Forum
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Leaderboard
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="font-Poppins font-medium mb-4">Dukungan</h3>
              <ul className="space-y-2 text-blue-200 font-Poppins">
                <li>
                  <a href="#" className="hover:text-white">
                    Bantuan
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    FAQ
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Kontak
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Komunitas
                  </a>
                </li>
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
