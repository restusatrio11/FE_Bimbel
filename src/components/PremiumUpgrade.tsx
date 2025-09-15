import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Crown, 
  Star, 
  Check, 
  X, 
  Trophy, 
  Book, 
  Users, 
  Zap,
  CreditCard,
  Smartphone,
  Banknote,
  ArrowRight,
  Shield,
  Clock,
  Target
} from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Separator } from './ui/separator';
import { toast } from 'sonner@2.0.3';

interface PremiumUpgradeProps {
  onUpgradeSuccess: () => void;
  onBack: () => void;
}

export default function PremiumUpgrade({ onUpgradeSuccess, onBack }: PremiumUpgradeProps) {
  const [selectedPayment, setSelectedPayment] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    paymentMethod: ''
  });

  const premiumFeatures = [
    {
      icon: <Book className="w-5 h-5" />,
      title: "Bank Soal Lengkap",
      description: "Akses 10,000+ soal TIU, TWK, dan TPA dengan pembahasan detail"
    },
    {
      icon: <Target className="w-5 h-5" />,
      title: "Try Out Unlimited",
      description: "Try out mingguan dengan sistem penilaian akurat seperti ujian asli"
    },
    {
      icon: <Trophy className="w-5 h-5" />,
      title: "Analisis Performa",
      description: "Laporan detail kemampuan dan rekomendasi belajar personal"
    },
    {
      icon: <Users className="w-5 h-5" />,
      title: "Bimbingan Mentor",
      description: "Konsultasi langsung dengan mentor berpengalaman STIS"
    },
    {
      icon: <Zap className="w-5 h-5" />,
      title: "Materi Premium",
      description: "Video pembelajaran, ebook, dan ringkasan materi eksklusif"
    },
    {
      icon: <Clock className="w-5 h-5" />,
      title: "Akses 24/7",
      description: "Belajar kapan saja tanpa batasan waktu dan lokasi"
    }
  ];

  const paymentMethods = [
    {
      id: 'bank_transfer',
      name: 'Transfer Bank',
      icon: <Banknote className="w-5 h-5" />,
      description: 'BCA, Mandiri, BRI, BNI'
    },
    {
      id: 'e_wallet',
      name: 'E-Wallet',
      icon: <Smartphone className="w-5 h-5" />,
      description: 'GoPay, OVO, DANA, ShopeePay'
    },
    {
      id: 'credit_card',
      name: 'Kartu Kredit',
      icon: <CreditCard className="w-5 h-5" />,
      description: 'Visa, Mastercard, JCB'
    }
  ];

  const comparisonFeatures = [
    { feature: "Akses Bank Soal", free: "100 soal", premium: "10,000+ soal" },
    { feature: "Try Out", free: "1x per bulan", premium: "Unlimited" },
    { feature: "Pembahasan Detail", free: false, premium: true },
    { feature: "Analisis Performa", free: false, premium: true },
    { feature: "Bimbingan Mentor", free: false, premium: true },
    { feature: "Materi Premium", free: false, premium: true },
    { feature: "Forum Diskusi", free: true, premium: true },
    { feature: "Leaderboard", free: true, premium: true }
  ];

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handlePaymentSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!formData.name || !formData.email || !formData.phone || !selectedPayment) {
      toast.error('Mohon lengkapi semua data yang diperlukan');
      return;
    }

    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      toast.success('Pembayaran berhasil! Akun Premium Anda telah diaktifkan');
      onUpgradeSuccess();
    }, 3000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-cyan-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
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
              <Crown className="w-8 h-8 text-yellow-500" />
            </motion.div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-[#003366] to-[#66CCFF] bg-clip-text text-transparent">
              Upgrade ke Premium
            </h1>
          </div>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Tingkatkan persiapan ujian STIS Anda dengan akses lengkap ke semua fitur premium
          </p>
          <Badge className="mt-4 bg-gradient-to-r from-[#003366] to-[#66CCFF] text-white px-6 py-2">
            🚀 Spesial Promo: Rp 20.000 untuk akses penuh!
          </Badge>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          {/* Left Side - Features & Comparison */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
          >
            {/* Premium Features */}
            <Card className="mb-8 border-2 border-[#66CCFF]/30 shadow-xl">
              <CardHeader className="bg-gradient-to-r from-[#003366] to-[#66CCFF] text-white rounded-t-lg">
                <CardTitle className="flex items-center gap-2">
                  <Star className="w-6 h-6" />
                  Fitur Premium Eksklusif
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-4">
                  {premiumFeatures.map((feature, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex items-start gap-3 p-3 rounded-xl bg-blue-50 hover:bg-blue-100 transition-colors"
                    >
                      <div className="bg-[#003366] text-white p-2 rounded-lg">
                        {feature.icon}
                      </div>
                      <div>
                        <h3 className="font-semibold text-[#003366] mb-1">{feature.title}</h3>
                        <p className="text-sm text-gray-600">{feature.description}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Comparison Table */}
            <Card className="border-2 border-gray-200 shadow-lg">
              <CardHeader>
                <CardTitle className="text-[#003366]">Perbandingan Paket</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3">Fitur</th>
                        <th className="text-center py-3">Gratis</th>
                        <th className="text-center py-3 bg-gradient-to-r from-[#003366] to-[#66CCFF] text-white rounded">Premium</th>
                      </tr>
                    </thead>
                    <tbody>
                      {comparisonFeatures.map((item, index) => (
                        <tr key={index} className="border-b hover:bg-gray-50">
                          <td className="py-3 font-medium">{item.feature}</td>
                          <td className="text-center py-3">
                            {typeof item.free === 'boolean' ? (
                              item.free ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-red-500 mx-auto" />
                            ) : (
                              <span className="text-sm text-gray-600">{item.free}</span>
                            )}
                          </td>
                          <td className="text-center py-3">
                            {typeof item.premium === 'boolean' ? (
                              item.premium ? <Check className="w-4 h-4 text-green-500 mx-auto" /> : <X className="w-4 h-4 text-red-500 mx-auto" />
                            ) : (
                              <span className="text-sm font-semibold text-[#003366]">{item.premium}</span>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Right Side - Payment Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="border-2 border-[#66CCFF]/30 shadow-xl sticky top-8">
              <CardHeader className="bg-gradient-to-r from-[#003366] to-[#66CCFF] text-white rounded-t-lg">
                <CardTitle className="flex items-center justify-between">
                  <span>Upgrade Premium</span>
                  <Badge className="bg-yellow-500 text-black">Rp 20.000</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <form onSubmit={handlePaymentSubmit} className="space-y-6">
                  {/* Personal Information */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-[#003366] flex items-center gap-2">
                      <Shield className="w-4 h-4" />
                      Informasi Personal
                    </h3>
                    
                    <div>
                      <Label htmlFor="name">Nama Lengkap</Label>
                      <Input
                        id="name"
                        type="text"
                        placeholder="Masukkan nama lengkap"
                        value={formData.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="email">Email</Label>
                      <Input
                        id="email"
                        type="email"
                        placeholder="email@example.com"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="phone">Nomor HP</Label>
                      <Input
                        id="phone"
                        type="tel"
                        placeholder="08xxxxxxxxxx"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="mt-1"
                      />
                    </div>
                  </div>

                  <Separator />

                  {/* Payment Methods */}
                  <div className="space-y-4">
                    <h3 className="font-semibold text-[#003366] flex items-center gap-2">
                      <CreditCard className="w-4 h-4" />
                      Metode Pembayaran
                    </h3>
                    
                    <div className="grid gap-3">
                      {paymentMethods.map((method) => (
                        <motion.div
                          key={method.id}
                          whileHover={{ scale: 1.02 }}
                          whileTap={{ scale: 0.98 }}
                          className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                            selectedPayment === method.id
                              ? 'border-[#003366] bg-blue-50'
                              : 'border-gray-200 hover:border-[#66CCFF]'
                          }`}
                          onClick={() => setSelectedPayment(method.id)}
                        >
                          <div className="flex items-center gap-3">
                            <div className={`p-2 rounded-lg ${
                              selectedPayment === method.id 
                                ? 'bg-[#003366] text-white' 
                                : 'bg-gray-100'
                            }`}>
                              {method.icon}
                            </div>
                            <div>
                              <h4 className="font-semibold">{method.name}</h4>
                              <p className="text-sm text-gray-600">{method.description}</p>
                            </div>
                            {selectedPayment === method.id && (
                              <Check className="w-5 h-5 text-[#003366] ml-auto" />
                            )}
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  <Separator />

                  {/* Price Summary */}
                  <div className="bg-gray-50 p-4 rounded-xl space-y-2">
                    <div className="flex justify-between items-center">
                      <span>Paket Premium (1 Tahun)</span>
                      <span className="line-through text-gray-500">Rp 150.000</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-green-600">Diskon Spesial</span>
                      <span className="text-green-600">-Rp 130.000</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between items-center font-bold text-lg">
                      <span>Total Pembayaran</span>
                      <span className="text-[#003366]">Rp 20.000</span>
                    </div>
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isProcessing}
                    className="w-full bg-gradient-to-r from-[#003366] to-[#66CCFF] hover:opacity-90 text-white py-3 rounded-xl transition-all transform hover:scale-105"
                  >
                    {isProcessing ? (
                      <div className="flex items-center gap-2">
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-4 h-4 border-2 border-white border-t-transparent rounded-full"
                        />
                        Memproses Pembayaran...
                      </div>
                    ) : (
                      <div className="flex items-center gap-2">
                        <Crown className="w-5 h-5" />
                        Upgrade ke Premium
                        <ArrowRight className="w-4 h-4" />
                      </div>
                    )}
                  </Button>

                  <p className="text-xs text-gray-500 text-center">
                    Dengan melakukan pembayaran, Anda menyetujui syarat dan ketentuan kami.
                    Akses Premium akan aktif setelah pembayaran berhasil diverifikasi.
                  </p>
                </form>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Back Button */}
        <div className="text-center">
          <Button
            variant="outline"
            onClick={onBack}
            className="border-[#003366] text-[#003366] hover:bg-[#003366] hover:text-white"
          >
            Kembali ke Dashboard
          </Button>
        </div>
      </div>
    </div>
  );
}