import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageSquare, Users, TrendingUp, Clock, ThumbsUp, Reply, Plus, Search, Filter, Star, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';
import { ImageWithFallback } from './figma/ImageWithFallback';

const Forum = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedThread, setSelectedThread] = useState<number | null>(null);
  const [newReply, setNewReply] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'Semua Kategori', count: 156, color: 'from-[#003366] to-[#66CCFF]' },
    { id: 'tiu', name: 'Tes Intelegensi Umum', count: 45, color: 'from-blue-500 to-cyan-500' },
    { id: 'twk', name: 'Tes Wawasan Kebangsaan', count: 38, color: 'from-green-500 to-emerald-500' },
    { id: 'tpa', name: 'Tes Potensi Akademik', count: 42, color: 'from-purple-500 to-pink-500' },
    { id: 'general', name: 'Diskusi Umum', count: 31, color: 'from-orange-500 to-red-500' }
  ];

  const threads = [
    {
      id: 1,
      title: 'Cara efektif menghitung probabilitas dalam soal TIU',
      excerpt: 'Halo teman-teman, ada yang punya tips khusus untuk mengerjakan soal probabilitas? Sering kali saya terjebak dengan perhitungan yang rumit...',
      author: 'Andi Pratama',
      authorAvatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face',
      categoryId: 'tiu',
      categoryName: 'TIU',
      replies: 23,
      likes: 45,
      lastActivity: '2 jam lalu',
      isPinned: false,
      isSolved: true,
      badges: ['🏆', '⭐', '🔥']
    },
    {
      id: 2,
      title: 'Strategi menghadapi soal penalaran logis yang kompleks',
      excerpt: 'Sharing pengalaman saya dalam mengerjakan soal penalaran logis. Biasanya saya menggunakan metode diagram untuk mempermudah...',
      author: 'Sari Indrawati',
      authorAvatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b789?w=150&h=150&fit=crop&crop=face',
      categoryId: 'tiu',
      categoryName: 'TIU',
      replies: 18,
      likes: 32,
      lastActivity: '4 jam lalu',
      isPinned: true,
      isSolved: false,
      badges: ['⭐', '💎']
    },
    {
      id: 3,
      title: 'Materi TWK tentang sistem pemerintahan Indonesia',
      excerpt: 'Apakah ada yang punya rangkuman lengkap tentang sistem pemerintahan Indonesia? Terutama yang berkaitan dengan DPR, DPD, dan MPR...',
      author: 'Budi Santoso',
      authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
      categoryId: 'twk',
      categoryName: 'TWK',
      replies: 35,
      likes: 67,
      lastActivity: '1 hari lalu',
      isPinned: false,
      isSolved: true,
      badges: ['🏆', '🔥', '👑']
    },
    {
      id: 4,
      title: 'Tips menghafal pancasila dan UUD 1945 dengan mudah',
      excerpt: 'Saya ingin berbagi metode mnemonik yang saya gunakan untuk menghafal Pancasila dan pasal-pasal penting UUD 1945...',
      author: 'Maya Sari',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      categoryId: 'twk',
      categoryName: 'TWK',
      replies: 42,
      likes: 89,
      lastActivity: '2 hari lalu',
      isPinned: false,
      isSolved: false,
      badges: ['⭐', '💎', '🌟']
    },
    {
      id: 5,
      title: 'Latihan soal TPA verbal reasoning terbaru',
      excerpt: 'Ada yang punya kumpulan soal TPA verbal reasoning yang update? Saya merasa perlu banyak latihan untuk bagian ini...',
      author: 'Dian Kusuma',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      categoryId: 'tpa',
      categoryName: 'TPA',
      replies: 15,
      likes: 28,
      lastActivity: '3 hari lalu',
      isPinned: false,
      isSolved: false,
      badges: ['🔥']
    }
  ];

  const trendingThreads = [
    { id: 1, title: 'Cara efektif menghitung probabilitas', replies: 23 },
    { id: 3, title: 'Materi TWK sistem pemerintahan', replies: 35 },
    { id: 4, title: 'Tips menghafal Pancasila dan UUD', replies: 42 },
    { id: 2, title: 'Strategi penalaran logis kompleks', replies: 18 },
    { id: 5, title: 'Latihan TPA verbal reasoning', replies: 15 }
  ];

  const filteredThreads = threads.filter(thread => {
    const matchesCategory = selectedCategory === 'all' || thread.categoryId === selectedCategory;
    const matchesSearch = thread.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         thread.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const currentThread = selectedThread ? threads.find(t => t.id === selectedThread) : null;

  const threadReplies = [
    {
      id: 1,
      author: 'Rio Mahendra',
      authorAvatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?w=150&h=150&fit=crop&crop=face',
      content: 'Saya biasanya menggunakan diagram pohon untuk soal probabilitas. Sangat membantu untuk memvisualisasikan setiap kemungkinan yang ada.',
      timestamp: '1 jam lalu',
      likes: 12,
      badges: ['⭐', '🔥']
    },
    {
      id: 2,
      author: 'Maya Sari',
      authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face',
      content: 'Setuju dengan Rio! Diagram pohon memang sangat efektif. Saya juga sering menggunakan rumus kombinasi dan permutasi sebagai shortcut.',
      timestamp: '45 menit lalu',
      likes: 8,
      badges: ['💎']
    },
    {
      id: 3,
      author: 'Dian Kusuma',
      authorAvatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face',
      content: 'Ada tips untuk soal probabilitas kondisional? Saya masih sering bingung dengan rumus P(A|B).',
      timestamp: '30 menit lalu',
      likes: 5,
      badges: ['🌟']
    }
  ];

  if (selectedThread && currentThread) {
    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Back Button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.4 }}
        >
          <Button
            variant="outline"
            onClick={() => setSelectedThread(null)}
            className="mb-6 border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
          >
            ← Kembali ke Forum
          </Button>
        </motion.div>

        {/* Thread Detail */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader className="border-b border-gray-100">
              <div className="flex items-start gap-4">
                <div className="w-14 h-14 rounded-2xl overflow-hidden">
                  <ImageWithFallback
                    src={currentThread.authorAvatar}
                    alt={currentThread.author}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-blue-100 text-blue-800 text-xs font-Poppins">
                      {currentThread.categoryName}
                    </Badge>
                    {currentThread.isPinned && (
                      <Badge className="bg-yellow-100 text-yellow-800 text-xs font-Poppins">
                        📌 Pinned
                      </Badge>
                    )}
                    {currentThread.isSolved && (
                      <Badge className="bg-green-100 text-green-800 text-xs font-Poppins">
                        ✅ Terjawab
                      </Badge>
                    )}
                  </div>
                  <h1 className="text-2xl text-[#003366] font-Poppins font-semibold mb-2">
                    {currentThread.title}
                  </h1>
                  <div className="flex items-center gap-4 text-sm text-gray-600 font-Poppins">
                    <span className="font-medium text-[#003366]">{currentThread.author}</span>
                    <div className="flex gap-1">
                      {currentThread.badges.map((badge, index) => (
                        <span key={index}>{badge}</span>
                      ))}
                    </div>
                    <span>{currentThread.lastActivity}</span>
                  </div>
                </div>
              </div>
            </CardHeader>
            <CardContent className="p-6">
              <p className="text-gray-700 font-Poppins leading-relaxed">
                {currentThread.excerpt}
              </p>
              <div className="flex items-center gap-6 mt-6 pt-4 border-t border-gray-100">
                <motion.button 
                  className="flex items-center gap-2 text-blue-600 hover:text-blue-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <ThumbsUp className="w-4 h-4" />
                  <span className="font-Poppins">{currentThread.likes} Suka</span>
                </motion.button>
                <motion.button 
                  className="flex items-center gap-2 text-green-600 hover:text-green-700 transition-colors"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Reply className="w-4 h-4" />
                  <span className="font-Poppins">{currentThread.replies} Balasan</span>
                </motion.button>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Replies */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, staggerChildren: 0.1 }}
          className="space-y-4"
        >
          <h2 className="text-xl text-[#003366] font-Poppins font-semibold">
            Balasan ({threadReplies.length})
          </h2>
          
          {threadReplies.map((reply, index) => (
            <motion.div
              key={reply.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.4 + index * 0.1 }}
            >
              <Card className="border-0 shadow-sm rounded-2xl">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl overflow-hidden">
                      <ImageWithFallback
                        src={reply.authorAvatar}
                        alt={reply.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="font-medium text-[#003366] font-Poppins">{reply.author}</span>
                        <div className="flex gap-1">
                          {reply.badges.map((badge, index) => (
                            <span key={index} className="text-xs">{badge}</span>
                          ))}
                        </div>
                        <span className="text-sm text-gray-500 font-Poppins">{reply.timestamp}</span>
                      </div>
                      <p className="text-gray-700 font-Poppins mb-3">{reply.content}</p>
                      <div className="flex items-center gap-4">
                        <motion.button 
                          className="flex items-center gap-1 text-blue-600 hover:text-blue-700 transition-colors text-sm"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          <ThumbsUp className="w-3 h-3" />
                          <span className="font-Poppins">{reply.likes}</span>
                        </motion.button>
                        <motion.button 
                          className="text-gray-600 hover:text-gray-700 transition-colors text-sm font-Poppins"
                          whileHover={{ scale: 1.05 }}
                          whileTap={{ scale: 0.95 }}
                        >
                          Balas
                        </motion.button>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </motion.div>

        {/* Add Reply */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg text-[#003366] font-Poppins">Tulis Balasan</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <Textarea
                  value={newReply}
                  onChange={(e) => setNewReply(e.target.value)}
                  placeholder="Tulis balasan Anda di sini..."
                  className="min-h-32 rounded-xl border-gray-200 font-Poppins"
                />
                <div className="flex justify-end">
                  <motion.div
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button className="bg-gradient-to-r from-[#003366] to-[#66CCFF] hover:from-[#004488] hover:to-[#88DDFF] text-white rounded-xl font-Poppins">
                      Kirim Balasan
                    </Button>
                  </motion.div>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <motion.div 
        className="text-center space-y-4"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
      >
        <motion.div 
          className="flex justify-center"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <div className="w-16 h-16 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-2xl flex items-center justify-center">
            <MessageSquare className="w-8 h-8 text-white" />
          </div>
        </motion.div>
        <div>
          <h1 className="text-3xl text-[#003366] font-Poppins font-semibold">Forum Diskusi</h1>
          <p className="text-gray-600 font-Poppins">Berbagi ilmu dan diskusi bersama komunitas STIS Academy</p>
        </div>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <motion.div 
          className="space-y-6"
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.2, duration: 0.6 }}
        >
          {/* Categories */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg text-[#003366] font-Poppins flex items-center gap-2">
                <Filter className="w-5 h-5" />
                Kategori
              </CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4, staggerChildren: 0.05 }}
              >
                {categories.map((category, index) => (
                  <motion.button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full p-3 rounded-xl text-left transition-all duration-200 ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-[#003366] to-[#66CCFF] text-white'
                        : 'hover:bg-blue-50 text-[#003366]'
                    }`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.5 + index * 0.05 }}
                    whileHover={{ x: 5 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-Poppins">{category.name}</span>
                      <Badge className={`${
                        selectedCategory === category.id 
                          ? 'bg-white/20 text-white' 
                          : 'bg-blue-100 text-blue-700'
                      } font-Poppins`}>
                        {category.count}
                      </Badge>
                    </div>
                  </motion.button>
                ))}
              </motion.div>
            </CardContent>
          </Card>

          {/* Trending Topics */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg text-[#003366] font-Poppins flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Topik Trending
              </CardTitle>
            </CardHeader>
            <CardContent>
              <motion.div 
                className="space-y-3"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.6, staggerChildren: 0.05 }}
              >
                {trendingThreads.map((thread, index) => (
                  <motion.div
                    key={thread.id}
                    className="flex items-center justify-between p-2 hover:bg-blue-50 rounded-lg cursor-pointer transition-colors duration-200"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.7 + index * 0.05 }}
                    whileHover={{ x: 5 }}
                  >
                    <div className="flex items-center gap-3">
                      <span className="w-5 h-5 bg-[#003366] rounded-full text-white text-xs flex items-center justify-center font-Poppins">
                        {index + 1}
                      </span>
                      <span className="text-sm font-medium text-[#003366] font-Poppins truncate">
                        {thread.title}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 font-Poppins">
                      {thread.replies} balasan
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Search and Actions */}
          <motion.div 
            className="flex flex-col sm:flex-row gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-3 w-4 h-4 text-gray-400" />
              <Input
                type="text"
                placeholder="Cari diskusi..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 rounded-xl border-gray-200 font-Poppins"
              />
            </div>
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button className="bg-gradient-to-r from-[#003366] to-[#66CCFF] hover:from-[#004488] hover:to-[#88DDFF] text-white rounded-xl font-Poppins">
                <Plus className="w-4 h-4 mr-2" />
                Buat Thread Baru
              </Button>
            </motion.div>
          </motion.div>

          {/* Thread List */}
          <motion.div 
            className="space-y-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ staggerChildren: 0.1 }}
          >
            <AnimatePresence>
              {filteredThreads.map((thread, index) => (
                <motion.div
                  key={thread.id}
                  initial={{ opacity: 0, x: -30, scale: 0.95 }}
                  animate={{ opacity: 1, x: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 30, scale: 0.95 }}
                  transition={{ 
                    delay: index * 0.1,
                    duration: 0.4,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    x: 5,
                    scale: 1.02,
                    transition: { type: "spring", stiffness: 400 }
                  }}
                  layout
                >
                  <Card
                    className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 cursor-pointer"
                    onClick={() => setSelectedThread(thread.id)}
                  >
                    <CardContent className="p-6">
                      <div className="flex items-start gap-4">
                        <motion.div 
                          className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0"
                          whileHover={{ scale: 1.1 }}
                        >
                          <ImageWithFallback
                            src={thread.authorAvatar}
                            alt={thread.author}
                            className="w-full h-full object-cover"
                          />
                        </motion.div>
                        
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-2">
                            {thread.isPinned && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", delay: 0.2 }}
                              >
                                <Badge className="bg-yellow-100 text-yellow-800 text-xs font-Poppins">
                                  📌 Pinned
                                </Badge>
                              </motion.div>
                            )}
                            {thread.isSolved && (
                              <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1 }}
                                transition={{ type: "spring", delay: 0.3 }}
                              >
                                <Badge className="bg-green-100 text-green-800 text-xs font-Poppins">
                                  ✅ Terjawab
                                </Badge>
                              </motion.div>
                            )}
                            <Badge className="bg-blue-100 text-blue-800 text-xs font-Poppins">
                              {thread.categoryName}
                            </Badge>
                          </div>
                          
                          <h3 className="text-lg text-[#003366] font-Poppins font-semibold mb-2 line-clamp-2">
                            {thread.title}
                          </h3>
                          
                          <p className="text-gray-600 font-Poppins text-sm mb-3 line-clamp-2">
                            {thread.excerpt}
                          </p>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4 text-sm text-gray-600 font-Poppins">
                              <span className="font-medium text-[#003366]">{thread.author}</span>
                              <motion.div 
                                className="flex gap-1"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                transition={{ delay: 0.5, staggerChildren: 0.1 }}
                              >
                                {thread.badges.map((badge, badgeIndex) => (
                                  <motion.span 
                                    key={badgeIndex} 
                                    className="text-xs"
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ delay: badgeIndex * 0.1 }}
                                    whileHover={{ scale: 1.3 }}
                                  >
                                    {badge}
                                  </motion.span>
                                ))}
                              </motion.div>
                            </div>
                            
                            <div className="flex items-center gap-4 text-sm text-gray-600 font-Poppins">
                              <motion.div 
                                className="flex items-center gap-1"
                                whileHover={{ scale: 1.1 }}
                              >
                                <MessageSquare className="w-4 h-4" />
                                <span>{thread.replies}</span>
                              </motion.div>
                              <motion.div 
                                className="flex items-center gap-1"
                                whileHover={{ scale: 1.1 }}
                              >
                                <ThumbsUp className="w-4 h-4" />
                                <span>{thread.likes}</span>
                              </motion.div>
                              <motion.div 
                                className="flex items-center gap-1"
                                whileHover={{ scale: 1.1 }}
                              >
                                <Clock className="w-4 h-4" />
                                <span>{thread.lastActivity}</span>
                              </motion.div>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Load More */}
          <div className="text-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button
                variant="outline"
                className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
              >
                Muat Lebih Banyak
              </Button>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forum;