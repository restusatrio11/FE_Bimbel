import React, { useState } from 'react';
import { MessageSquare, Users, TrendingUp, Clock, ThumbsUp, Reply, Plus, Search, Filter, Star, Award } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ImageWithFallback } from './figma/ImageWithFallback';

const Forum = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [selectedThread, setSelectedThread] = useState<string | null>(null);

  const categories = [
    { id: 'all', name: 'Semua Kategori', icon: MessageSquare, count: 250, color: 'from-blue-500 to-cyan-500' },
    { id: 'questions', name: 'Tanya Jawab Soal', icon: Users, count: 89, color: 'from-green-500 to-emerald-500' },
    { id: 'tips', name: 'Tips & Trik Lolos', icon: TrendingUp, count: 67, color: 'from-purple-500 to-pink-500' },
    { id: 'experience', name: 'Pengalaman Alumni', icon: Star, count: 45, color: 'from-yellow-500 to-orange-500' },
    { id: 'study', name: 'Grup Belajar', icon: Award, count: 32, color: 'from-red-500 to-pink-500' },
    { id: 'general', name: 'Diskusi Umum', icon: MessageSquare, count: 17, color: 'from-indigo-500 to-purple-500' }
  ];

  const threads = [
    {
      id: '1',
      title: 'Cara Menyelesaikan Soal Logika Matematika dengan Cepat',
      author: 'Ahmad Rizki',
      authorAvatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'tips',
      categoryName: 'Tips & Trik',
      replies: 23,
      likes: 45,
      lastActivity: '2 jam yang lalu',
      isPinned: true,
      isSolved: true,
      badges: ['🏆', '⚡'],
      excerpt: 'Sharing pengalaman dan tips untuk menyelesaikan soal logika matematika dengan lebih efisien...'
    },
    {
      id: '2',
      title: 'Bantuan: Sinonim kata "Perspektif" itu apa ya?',
      author: 'Sari Dewi',
      authorAvatar: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'questions',
      categoryName: 'Tanya Jawab',
      replies: 8,
      likes: 12,
      lastActivity: '4 jam yang lalu',
      isPinned: false,
      isSolved: true,
      badges: [],
      excerpt: 'Tolong bantu jawab ya teman-teman, saya bingung dengan sinonim kata perspektif...'
    },
    {
      id: '3',
      title: 'Pengalaman Lolos STIS 2024 - AMA (Ask Me Anything)',
      author: 'Rio Mahendra',
      authorAvatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'experience',
      categoryName: 'Pengalaman Alumni',
      replies: 67,
      likes: 128,
      lastActivity: '1 hari yang lalu',
      isPinned: true,
      isSolved: false,
      badges: ['👑', '🎯', '💎'],
      excerpt: 'Halo semua! Saya baru saja diterima di STIS 2024. Silakan tanya apa saja tentang persiapan dan strategi belajar...'
    },
    {
      id: '4',
      title: 'Mari Bentuk Grup Belajar Online - Batch 2025',
      author: 'Maya Putri',
      authorAvatar: 'https://images.unsplash.com/photo-1630705605873-5d7776c38d78?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwb25saW5lJTIwbGVhcm5pbmd8ZW58MXx8fHwxNzU3MjIzNjcxfDA&ixlib=rb-4.1.0&q=80&w=1080', 
      category: 'study',
      categoryName: 'Grup Belajar',
      replies: 15,
      likes: 28,
      lastActivity: '6 jam yang lalu',
      isPinned: false,
      isSolved: false,
      badges: ['⚔️', '🌟'],
      excerpt: 'Yuk kita bentuk grup belajar untuk persiapan STIS 2025. Target konsisten belajar setiap hari...'
    },
    {
      id: '5',
      title: 'Rekomendasi Buku Tambahan untuk Persiapan TWK',
      author: 'Budi Santoso',
      authorAvatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080',
      category: 'general',
      categoryName: 'Diskusi Umum',
      replies: 19,
      likes: 34,
      lastActivity: '12 jam yang lalu',
      isPinned: false,
      isSolved: false,
      badges: ['📚', '🎯'],
      excerpt: 'Ada yang punya rekomendasi buku bagus untuk materi TWK selain yang sudah ada di platform?'
    }
  ];

  const popularThreads = threads.slice(0, 3);
  const filteredThreads = selectedCategory === 'all' 
    ? threads 
    : threads.filter(thread => thread.category === selectedCategory);

  const threadDetails = {
    id: '1',
    title: 'Cara Menyelesaikan Soal Logica Matematika dengan Cepat',
    content: `Halo teman-teman! Setelah lolos STIS tahun ini, saya ingin berbagi beberapa tips yang sangat membantu saya dalam menyelesaikan soal logika matematika dengan lebih cepat dan akurat.

**Strategi Utama:**

1. **Pahami Pola Dasar**
   - Selalu cari pola angka atau urutan
   - Jangan terburu-buru menjawab
   - Tulis pola yang ditemukan

2. **Teknik Eliminasi**
   - Hilangkan jawaban yang jelas salah
   - Fokus pada 2-3 pilihan terakhir
   - Gunakan logika mundur

3. **Manajemen Waktu**
   - Alokasikan maksimal 2 menit per soal
   - Skip soal yang terlalu sulit
   - Kembali lagi jika ada waktu

Semoga membantu! Ada yang mau tanya lebih detail?`,
    author: 'Ahmad Rizki',
    authorAvatar: 'https://images.unsplash.com/photo-1628887590259-9222254ecfea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwc3VjY2VzcyUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc1NzE1ODUzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    badges: ['🏆', '⚡', '🎯'],
    timePosted: '2 jam yang lalu',
    likes: 45,
    replies: [
      {
        id: 'r1',
        author: 'Sari Dewi',
        authorAvatar: 'https://images.unsplash.com/photo-1557425631-f132f06f4aa1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvZmZpY2UlMjB0ZWFtd29yayUyMGNvbGxhYm9yYXRpb258ZW58MXx8fHwxNzU3MjUxNDA2fDA&ixlib=rb-4.1.0&q=80&w=1080',
        content: 'Wah terima kasih tips nya kak! Sangat membantu. Btw untuk soal deret angka yang rumit gimana ya?',
        timePosted: '1 jam yang lalu',
        likes: 8
      },
      {
        id: 'r2',
        author: 'Budi Santoso',
        authorAvatar: 'https://images.unsplash.com/photo-1595315343110-9b445a960442?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib29rcyUyMGVkdWNhdGlvbiUyMHN0dWR5fGVufDF8fHx8MTc1NzE0NTQwMHww&ixlib=rb-4.1.0&q=80&w=1080',
        content: 'Setuju banget sama point manajemen waktu. Dulu saya sering stuck di 1 soal terlalu lama.',
        timePosted: '45 menit yang lalu',
        likes: 5
      }
    ]
  };

  if (selectedThread) {
    return (
      <div className="max-w-5xl mx-auto p-6 space-y-6">
        {/* Back Button */}
        <Button
          variant="outline"
          onClick={() => setSelectedThread(null)}
          className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
        >
          ← Kembali ke Forum
        </Button>

        {/* Thread Content */}
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader className="border-b">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <CardTitle className="text-2xl text-[#003366] font-Poppins mb-2">
                  {threadDetails.title}
                </CardTitle>
                <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-full overflow-hidden">
                      <ImageWithFallback
                        src={threadDetails.authorAvatar}
                        alt={threadDetails.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <span className="font-medium text-[#003366] font-Poppins">{threadDetails.author}</span>
                  </div>
                  <div className="flex gap-1">
                    {threadDetails.badges.map((badge, index) => (
                      <div key={index} className="w-6 h-6 bg-gray-100 rounded-lg flex items-center justify-center text-sm">
                        {badge}
                      </div>
                    ))}
                  </div>
                  <span className="text-sm text-gray-600 font-Poppins">{threadDetails.timePosted}</span>
                </div>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-6">
            <div className="prose max-w-none font-Poppins text-gray-700 mb-6">
              <div className="whitespace-pre-line">{threadDetails.content}</div>
            </div>
            
            <div className="flex items-center gap-6 pt-4 border-t">
              <Button variant="outline" className="rounded-xl font-Poppins">
                <ThumbsUp className="w-4 h-4 mr-2" />
                {threadDetails.likes} Suka
              </Button>
              <Button variant="outline" className="rounded-xl font-Poppins">
                <Reply className="w-4 h-4 mr-2" />
                Balas
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Replies */}
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-[#003366] font-Poppins">
              {threadDetails.replies.length} Balasan
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {threadDetails.replies.map((reply) => (
              <div key={reply.id} className="border-l-4 border-blue-200 pl-6 space-y-3">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full overflow-hidden">
                    <ImageWithFallback
                      src={reply.authorAvatar}
                      alt={reply.author}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <span className="font-medium text-[#003366] font-Poppins">{reply.author}</span>
                  <span className="text-sm text-gray-600 font-Poppins">{reply.timePosted}</span>
                </div>
                <p className="text-gray-700 font-Poppins">{reply.content}</p>
                <div className="flex items-center gap-4">
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#003366] font-Poppins">
                    <ThumbsUp className="w-3 h-3 mr-1" />
                    {reply.likes}
                  </Button>
                  <Button variant="ghost" size="sm" className="text-gray-600 hover:text-[#003366] font-Poppins">
                    <Reply className="w-3 h-3 mr-1" />
                    Balas
                  </Button>
                </div>
              </div>
            ))}
            
            {/* Reply Form */}
            <div className="bg-gray-50 p-6 rounded-xl">
              <h4 className="font-medium text-[#003366] font-Poppins mb-3">Tulis Balasan</h4>
              <textarea
                className="w-full h-24 p-3 border border-gray-200 rounded-xl resize-none font-Poppins"
                placeholder="Bagikan pendapat atau jawaban Anda..."
              />
              <div className="flex justify-end mt-3">
                <Button className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl font-Poppins">
                  Kirim Balasan
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-8">
      {/* Header */}
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-2xl flex items-center justify-center">
            <Users className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl text-[#003366] font-Poppins font-semibold">Forum Diskusi</h1>
        <p className="text-gray-600 font-Poppins max-w-2xl mx-auto">
          Bergabunglah dengan komunitas pejuang STIS. Diskusi, berbagi tips, dan saling membantu untuk mencapai impian bersama.
        </p>
      </div>

      {/* Search and Actions */}
      <Card className="border-0 shadow-lg rounded-2xl">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input
                placeholder="Cari topik diskusi..."
                className="pl-10 rounded-xl border-gray-200 font-Poppins"
              />
            </div>
            <div className="flex gap-3">
              <Button
                variant="outline"
                className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
              >
                <Filter className="w-4 h-4 mr-2" />
                Filter
              </Button>
              <Button className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl font-Poppins">
                <Plus className="w-4 h-4 mr-2" />
                Buat Topik Baru
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="grid lg:grid-cols-4 gap-8">
        {/* Sidebar */}
        <div className="space-y-6">
          {/* Categories */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg text-[#003366] font-Poppins">Kategori</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {categories.map((category) => {
                const Icon = category.icon;
                return (
                  <button
                    key={category.id}
                    onClick={() => setSelectedCategory(category.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-200 font-Poppins ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-[#003366] to-[#0066CC] text-white'
                        : 'hover:bg-gray-50 text-gray-700'
                    }`}
                  >
                    <Icon className="w-4 h-4" />
                    <span className="flex-1 text-left">{category.name}</span>
                    <Badge variant="secondary" className="text-xs">
                      {category.count}
                    </Badge>
                  </button>
                );
              })}
            </CardContent>
          </Card>

          {/* Popular This Week */}
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <CardTitle className="text-lg text-[#003366] font-Poppins flex items-center gap-2">
                <TrendingUp className="w-5 h-5" />
                Trending Minggu Ini
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              {popularThreads.map((thread, index) => (
                <div
                  key={thread.id}
                  className="p-3 bg-gray-50 rounded-xl cursor-pointer hover:bg-gray-100 transition-colors"
                  onClick={() => setSelectedThread(thread.id)}
                >
                  <div className="flex items-center gap-2 mb-1">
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
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <div className="lg:col-span-3 space-y-6">
          {/* Thread List */}
          <div className="space-y-4">
            {filteredThreads.map((thread) => (
              <Card
                key={thread.id}
                className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 cursor-pointer"
                onClick={() => setSelectedThread(thread.id)}
              >
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-2xl overflow-hidden flex-shrink-0">
                      <ImageWithFallback
                        src={thread.authorAvatar}
                        alt={thread.author}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-2">
                        {thread.isPinned && (
                          <Badge className="bg-yellow-100 text-yellow-800 text-xs font-Poppins">
                            📌 Pinned
                          </Badge>
                        )}
                        {thread.isSolved && (
                          <Badge className="bg-green-100 text-green-800 text-xs font-Poppins">
                            ✅ Terjawab
                          </Badge>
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
                          <div className="flex gap-1">
                            {thread.badges.map((badge, index) => (
                              <span key={index} className="text-xs">{badge}</span>
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-4 text-sm text-gray-600 font-Poppins">
                          <div className="flex items-center gap-1">
                            <MessageSquare className="w-4 h-4" />
                            <span>{thread.replies}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <ThumbsUp className="w-4 h-4" />
                            <span>{thread.likes}</span>
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-4 h-4" />
                            <span>{thread.lastActivity}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center">
            <Button
              variant="outline"
              className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
            >
              Muat Lebih Banyak
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Forum;