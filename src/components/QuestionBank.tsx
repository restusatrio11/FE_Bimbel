import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BookOpen, Clock, CheckCircle, PlayCircle, Trophy, Target, Brain, Flag, ArrowRight } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { RadioGroup, RadioGroupItem } from './ui/radio-group';
import { Label } from './ui/label';

const QuestionBank = () => {
  const [selectedSubject, setSelectedSubject] = useState<string | null>(null);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState('');
  const [showExplanation, setShowExplanation] = useState(false);

  const subjects = [
    {
      id: 'tiu',
      name: 'TIU - Tes Intelegensi Umum',
      description: 'Tes kemampuan verbal, numerik, dan logika',
      progress: 75,
      totalQuestions: 450,
      completedQuestions: 338,
      averageScore: 87,
      icon: Brain,
      color: 'from-blue-500 to-cyan-500',
      topics: [
        { name: 'Sinonim & Antonim', questions: 80, completed: 65 },
        { name: 'Analogi Verbal', questions: 60, completed: 50 },
        { name: 'Logika Matematika', questions: 90, completed: 75 },
        { name: 'Deret Angka', questions: 70, completed: 55 },
        { name: 'Geometri', questions: 85, completed: 60 },
        { name: 'Pemahaman Bacaan', questions: 65, completed: 33 }
      ]
    },
    {
      id: 'twk',
      name: 'TWK - Tes Wawasan Kebangsaan',
      description: 'Pengetahuan tentang Indonesia dan pancasila',
      progress: 60,
      totalQuestions: 380,
      completedQuestions: 228,
      averageScore: 82,
      icon: Flag,
      color: 'from-green-500 to-emerald-500',
      topics: [
        { name: 'Pancasila', questions: 75, completed: 50 },
        { name: 'UUD 1945', questions: 65, completed: 40 },
        { name: 'Sejarah Indonesia', questions: 85, completed: 55 },
        { name: 'Geografi Indonesia', questions: 70, completed: 38 },
        { name: 'Budaya Nusantara', questions: 50, completed: 25 },
        { name: 'Sistem Politik', questions: 35, completed: 20 }
      ]
    },
    {
      id: 'tpa',
      name: 'TPA - Tes Potensi Akademik',
      description: 'Kemampuan akademik dan analisis',
      progress: 45,
      totalQuestions: 420,
      completedQuestions: 189,
      averageScore: 79,
      icon: Target,
      color: 'from-purple-500 to-pink-500',
      topics: [
        { name: 'Verbal', questions: 80, completed: 35 },
        { name: 'Numerik', questions: 95, completed: 45 },
        { name: 'Figural', questions: 75, completed: 30 },
        { name: 'Logika', questions: 85, completed: 40 },
        { name: 'Spasial', questions: 50, completed: 22 },
        { name: 'Reasoning', questions: 35, completed: 17 }
      ]
    }
  ];

  const sampleQuestion = {
    question: "Manakah yang merupakan sinonim dari kata 'PERSPEKTIF'?",
    options: [
      "Pandangan",
      "Masalah", 
      "Kesulitan",
      "Perbedaan",
      "Kesamaan"
    ],
    correctAnswer: 0,
    explanation: "Perspektif berarti cara pandang atau sudut pandang terhadap sesuatu. Sinonim yang tepat adalah 'Pandangan' karena memiliki makna yang sama yaitu cara melihat atau memahami sesuatu.",
    difficulty: "Mudah",
    topic: "Sinonim & Antonim"
  };

  const handleAnswerSubmit = () => {
    setShowExplanation(true);
  };

  const handleNextQuestion = () => {
    setCurrentQuestion(currentQuestion + 1);
    setSelectedAnswer('');
    setShowExplanation(false);
  };

  if (selectedSubject) {
    const subject = subjects.find(s => s.id === selectedSubject);
    if (!subject) return null;

    return (
      <div className="max-w-4xl mx-auto p-6 space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => setSelectedSubject(null)}
            className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl font-Poppins"
          >
            ← Kembali
          </Button>
          <div>
            <h1 className="text-2xl text-[#003366] font-Poppins font-semibold">{subject.name}</h1>
            <p className="text-gray-600 font-Poppins">{subject.description}</p>
          </div>
        </div>

        {/* Question Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.5 }}
        >
          <Card className="border-0 shadow-lg rounded-2xl">
            <CardHeader>
              <div className="flex items-center justify-between">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <CardTitle className="text-xl text-[#003366] font-Poppins">
                    Soal {currentQuestion + 1} dari {subject.totalQuestions}
                  </CardTitle>
                  <motion.div 
                    className="flex items-center gap-4 mt-2"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                  >
                    <Badge className="bg-blue-100 text-blue-700 font-Poppins">{sampleQuestion.topic}</Badge>
                    <Badge className="bg-green-100 text-green-700 font-Poppins">{sampleQuestion.difficulty}</Badge>
                  </motion.div>
                </motion.div>
                <motion.div 
                  className="flex items-center gap-2 text-gray-600"
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                >
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                  >
                    <Clock className="w-4 h-4" />
                  </motion.div>
                  <motion.span 
                    className="font-Poppins"
                    animate={{ 
                      color: ['#6b7280', '#ef4444', '#6b7280']
                    }}
                    transition={{ duration: 2, repeat: Infinity }}
                  >
                    2:30
                  </motion.span>
                </motion.div>
              </div>
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ delay: 0.5, duration: 0.8 }}
                style={{ originX: 0 }}
              >
                <Progress value={(currentQuestion / subject.totalQuestions) * 100} className="h-2 rounded-full" />
              </motion.div>
            </CardHeader>
          <CardContent className="space-y-6">
            <div className="bg-gray-50 p-6 rounded-xl">
              <h3 className="text-lg text-[#003366] font-Poppins font-medium mb-4">
                {sampleQuestion.question}
              </h3>
              
              <RadioGroup value={selectedAnswer} onValueChange={setSelectedAnswer}>
                <div className="space-y-3">
                  {sampleQuestion.options.map((option, index) => (
                    <div 
                      key={index} 
                      className={`flex items-center space-x-3 p-3 rounded-xl border transition-all duration-200 ${
                        showExplanation
                          ? index === sampleQuestion.correctAnswer
                            ? 'border-green-500 bg-green-50'
                            : selectedAnswer === index.toString() && index !== sampleQuestion.correctAnswer
                            ? 'border-red-500 bg-red-50'
                            : 'border-gray-200 bg-white'
                          : selectedAnswer === index.toString()
                          ? 'border-[#003366] bg-blue-50'
                          : 'border-gray-200 bg-white hover:border-blue-300'
                      }`}
                    >
                      <RadioGroupItem 
                        value={index.toString()} 
                        id={`option-${index}`}
                        disabled={showExplanation}
                      />
                      <Label 
                        htmlFor={`option-${index}`} 
                        className="flex-1 cursor-pointer font-Poppins"
                      >
                        {String.fromCharCode(65 + index)}. {option}
                      </Label>
                      {showExplanation && index === sampleQuestion.correctAnswer && (
                        <CheckCircle className="w-5 h-5 text-green-500" />
                      )}
                    </div>
                  ))}
                </div>
              </RadioGroup>
            </div>

            {showExplanation && (
              <div className="bg-blue-50 border border-blue-200 p-6 rounded-xl">
                <h4 className="font-semibold text-[#003366] font-Poppins mb-2">💡 Pembahasan:</h4>
                <p className="text-gray-700 font-Poppins">{sampleQuestion.explanation}</p>
              </div>
            )}

            <div className="flex justify-between">
              <div className="flex items-center gap-2 text-sm text-gray-600 font-Poppins">
                <Trophy className="w-4 h-4" />
                <span>+15 poin untuk jawaban benar</span>
              </div>
              
              <div className="flex gap-3">
                {!showExplanation ? (
                  <Button
                    onClick={handleAnswerSubmit}
                    disabled={!selectedAnswer}
                    className="bg-gradient-to-r from-[#003366] to-[#0066CC] hover:from-[#004488] hover:to-[#0088EE] text-white rounded-xl font-Poppins"
                  >
                    Kirim Jawaban
                  </Button>
                ) : (
                  <Button
                    onClick={handleNextQuestion}
                    className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white rounded-xl font-Poppins"
                  >
                    Soal Berikutnya
                    <ArrowRight className="w-4 h-4 ml-2" />
                  </Button>
                )}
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
      <div className="text-center space-y-4">
        <div className="flex justify-center">
          <div className="w-16 h-16 bg-gradient-to-br from-[#003366] to-[#66CCFF] rounded-2xl flex items-center justify-center">
            <BookOpen className="w-8 h-8 text-white" />
          </div>
        </div>
        <h1 className="text-3xl text-[#003366] font-Poppins font-semibold">Bank Soal STIS</h1>
        <p className="text-gray-600 font-Poppins max-w-2xl mx-auto">
          Kumpulan soal lengkap untuk persiapan ujian masuk STIS. Pilih mata pelajaran dan mulai berlatih!
        </p>
      </div>

      {/* Overall Progress */}
      <Card className="border-0 shadow-lg rounded-2xl bg-gradient-to-r from-blue-50 to-cyan-50">
        <CardContent className="p-6">
          <div className="grid md:grid-cols-4 gap-6">
            <div className="text-center">
              <div className="text-2xl text-[#003366] font-Poppins font-semibold">1,250</div>
              <div className="text-sm text-gray-600 font-Poppins">Total Soal Selesai</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-[#003366] font-Poppins font-semibold">82%</div>
              <div className="text-sm text-gray-600 font-Poppins">Rata-rata Akurasi</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-[#003366] font-Poppins font-semibold">60%</div>
              <div className="text-sm text-gray-600 font-Poppins">Progress Keseluruhan</div>
            </div>
            <div className="text-center">
              <div className="text-2xl text-[#003366] font-Poppins font-semibold">7</div>
              <div className="text-sm text-gray-600 font-Poppins">Hari Beruntun</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Subject Cards */}
      <motion.div 
        className="grid lg:grid-cols-3 gap-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ staggerChildren: 0.2 }}
      >
        {subjects.map((subject, index) => {
          const Icon = subject.icon;
          return (
            <motion.div
              key={subject.id}
              initial={{ opacity: 0, y: 50, rotateY: -30 }}
              animate={{ opacity: 1, y: 0, rotateY: 0 }}
              transition={{ 
                delay: index * 0.2,
                duration: 0.6,
                type: "spring",
                stiffness: 200
              }}
              whileHover={{ 
                y: -10,
                rotateY: 5,
                transition: { type: "spring", stiffness: 300 }
              }}
            >
              <Card className="border-0 shadow-lg rounded-2xl hover:shadow-xl transition-all duration-300 h-full">
                <CardHeader>
                  <div className="flex items-center gap-4">
                    <motion.div 
                      className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${subject.color} flex items-center justify-center`}
                      whileHover={{ 
                        scale: 1.2, 
                        rotate: 15,
                        transition: { type: "spring", stiffness: 400 }
                      }}
                      animate={{
                        rotate: [0, 5, -5, 0],
                        scale: [1, 1.05, 1]
                      }}
                      transition={{
                        duration: 4,
                        repeat: Infinity,
                        delay: index * 0.5
                      }}
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </motion.div>
                    <div className="flex-1">
                      <CardTitle className="text-lg text-[#003366] font-Poppins">{subject.name}</CardTitle>
                      <CardDescription className="font-Poppins">{subject.description}</CardDescription>
                    </div>
                  </div>
                </CardHeader>
              <CardContent className="space-y-6">
                <div className="space-y-3">
                  <div className="flex justify-between text-sm font-Poppins">
                    <span className="text-gray-600">Progress Keseluruhan</span>
                    <span className="text-[#003366] font-medium">{subject.progress}%</span>
                  </div>
                  <Progress value={subject.progress} className="h-3 rounded-full" />
                </div>

                <div className="grid grid-cols-2 gap-4 text-center">
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-lg text-[#003366] font-Poppins font-semibold">{subject.completedQuestions}</div>
                    <div className="text-xs text-gray-600 font-Poppins">Soal Selesai</div>
                  </div>
                  <div className="p-3 bg-gray-50 rounded-xl">
                    <div className="text-lg text-[#003366] font-Poppins font-semibold">{subject.averageScore}%</div>
                    <div className="text-xs text-gray-600 font-Poppins">Rata-rata Skor</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <h4 className="font-medium text-[#003366] font-Poppins">Topik Pembelajaran:</h4>
                  <div className="space-y-2">
                    {subject.topics.slice(0, 3).map((topic, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="text-gray-600 font-Poppins">{topic.name}</span>
                        <span className="text-[#003366] font-Poppins">{topic.completed}/{topic.questions}</span>
                      </div>
                    ))}
                    {subject.topics.length > 3 && (
                      <div className="text-xs text-gray-500 font-Poppins">+{subject.topics.length - 3} topik lainnya</div>
                    )}
                  </div>
                </div>

                <motion.div 
                  className="flex gap-3"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8 + index * 0.1 }}
                >
                  <motion.div className="flex-1">
                    <Button
                      onClick={() => setSelectedSubject(subject.id)}
                      className={`w-full bg-gradient-to-r ${subject.color} hover:opacity-90 text-white rounded-xl font-Poppins`}
                    >
                      <motion.div
                        animate={{ x: [0, 2, 0] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                      >
                        <PlayCircle className="w-4 h-4 mr-2" />
                      </motion.div>
                      Mulai Latihan
                    </Button>
                  </motion.div>
                  <motion.div
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Button
                      variant="outline"
                      className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white rounded-xl"
                    >
                      <Target className="w-4 h-4" />
                    </Button>
                  </motion.div>
                </motion.div>
              </CardContent>
            </Card>
            </motion.div>
          );
        })}
      </motion.div>

      {/* Quick Actions */}
      <div className="grid md:grid-cols-2 gap-8">
        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
              <Target className="w-6 h-6" />
              Try Out Simulasi
            </CardTitle>
            <CardDescription className="font-Poppins">
              Ujian simulasi dengan kondisi seperti tes sebenarnya
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm font-Poppins">
              <span className="text-gray-600">Try Out tersedia</span>
              <span className="text-[#003366] font-medium">15 paket</span>
            </div>
            <Button className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white rounded-xl font-Poppins">
              Mulai Try Out
            </Button>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-lg rounded-2xl">
          <CardHeader>
            <CardTitle className="text-xl text-[#003366] font-Poppins flex items-center gap-2">
              <Trophy className="w-6 h-6" />
              Tantangan Harian
            </CardTitle>
            <CardDescription className="font-Poppins">
              Selesaikan tantangan untuk mendapat poin bonus
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex justify-between text-sm font-Poppins">
              <span className="text-gray-600">Progress hari ini</span>
              <span className="text-[#003366] font-medium">12/20 soal</span>
            </div>
            <Progress value={60} className="h-2 rounded-full" />
            <Button className="w-full bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600 text-white rounded-xl font-Poppins">
              Lanjutkan Tantangan
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default QuestionBank;