import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { HiOutlineArrowRight, HiShieldCheck, HiCreditCard, HiThumbUp, HiClock, HiStar } from 'react-icons/hi';
import api from '../../services/api';
import CarCard from '../cars/CarCard';

// ============================================================
// LANDING PAGE (HOME)
// Desain modern dengan mesh gradient, micro-animations,
// fitur highlights, armada terpopuler, dan testimonials.
// ============================================================

const Hero = () => {
  const [popularCars, setPopularCars] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Ambil beberapa mobil populer untuk ditampilkan di beranda
    const fetchPopularCars = async () => {
      try {
        const response = await api.get('/cars?limit=3');
        setPopularCars(response.data.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching popular cars:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPopularCars();
  }, []);

  return (
    <div className="w-full">
      {/* ===== 1. HERO SECTION (Above the Fold) ===== */}
      <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden bg-mesh">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-blue-600/5 -skew-x-12 transform origin-top-right -z-10" />
        <div className="absolute top-20 right-20 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-blob -z-10" />
        <div className="absolute -bottom-24 -left-24 w-[500px] h-[500px] bg-cyan-400/10 rounded-full blur-3xl animate-blob animate-delay-400 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Text Content */}
            <div className="animate-slide-up">
              <span className="badge-premium bg-blue-100 text-blue-600 mb-6 inline-block font-bold px-4 py-1.5 shadow-sm">
                Platform Rental Mobil
              </span>
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-outfit font-extrabold leading-[1.1] text-slate-900 mb-6">
                Sewa Mobil <br />
                <span className="text-gradient">Lebih Mudah & Cepat</span>
              </h1>
              <p className="text-lg text-slate-600 mb-10 max-w-lg leading-relaxed">
                Nikmati perjalanan anda dengan armada kami, di jamin menjadi pengalaman yang tak terlupakan.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mb-12">
                <Link to="/cars" className="btn-primary flex items-center justify-center gap-2 text-lg !py-4 !px-8 hover:scale-105 group">
                  Sewa Sekarang <HiOutlineArrowRight className="group-hover:translate-x-1 transition-transform" />
                </Link>
                <Link to="/about" className="btn-secondary flex items-center justify-center gap-2 text-lg !py-4 !px-8 hover:bg-slate-100">
                  Pelajari Lebih Lanjut
                </Link>
              </div>

              {/* Stats Counters */}
              <div className="flex items-center gap-8 md:gap-12 pt-8 border-t border-slate-200/60">
                <div className="w-px h-12 bg-slate-200" />
                <div className="animate-fade-in" style={{ animationDelay: '500ms' }}>
                  <p className="text-3xl font-outfit font-bold text-slate-900">10k+</p>
                  <p className="text-sm font-medium text-slate-500 uppercase tracking-wide mt-1">Pelanggan</p>
                </div>
                <div className="w-px h-12 bg-slate-200" />
                <div className="animate-fade-in" style={{ animationDelay: '700ms' }}>
                  <p className="text-3xl font-outfit font-bold text-slate-900">4.9</p>
                  <div className="flex text-amber-400 text-sm mt-1">
                    <HiStar /><HiStar /><HiStar /><HiStar /><HiStar />
                  </div>
                </div>
              </div>
            </div>

            {/* Visual/Image Content */}
            <div className="relative animate-zoom-in lg:ml-10">
              <div className="relative z-10 rounded-[2.5rem] overflow-hidden shadow-2xl bg-white border-[8px] border-white/50 backdrop-blur-xl animate-float">
                <img
                  src="https://images.unsplash.com/photo-1531986627054-7f294d095acd?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D\"
                  alt="Premium SUV"
                  className="w-full h-full object-cover aspect-[4/3] hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-transparent to-transparent" />
                
                {/* Floating Price Tag */}
                <div className="absolute bottom-6 right-6 glass-dark p-4 rounded-2xl animate-bounce-slow">
                  <p className="text-white text-xs uppercase tracking-wider font-bold mb-1 opacity-80">Rental Mobil Terkenal</p>
                  <p className="text-white text-2xl font-outfit font-bold">Se Indonesia!</p>
                </div>
              </div>

              {/* Floating Info Badge */}
              <div className="absolute top-12 -left-8 glass px-6 py-4 rounded-2xl shadow-xl z-20 animate-pulse-glow flex items-center gap-4">
                <div className="w-12 h-12 bg-emerald-500/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <HiShieldCheck className="w-6 h-6 text-emerald-600" />
                </div>
                <div>
                  <p className="font-outfit font-bold text-slate-900">Asuransi Penuh</p>
                  <p className="text-xs text-slate-500 font-medium">Perjalanan 100% aman</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ===== 2. FEATURE HIGHLIGHTS ===== */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 animate-slide-up">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Kenapa BimbimId?</span>
            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-slate-900">
              Layanan Ekstra Untuk Pengalaman Istimewa
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: HiClock, title: 'Konfirmasi Instan', desc: 'Booking langsung diproses tanpa menunggu lama. Konfirmasi via email & WhatsApp.', color: 'text-blue-600', bg: 'bg-blue-50' },
              { icon: HiCreditCard, title: 'Harga Transparan', desc: 'Tidak ada biaya tersembunyi. Apa yang Anda lihat adalah apa yang Anda bayar.', color: 'text-emerald-600', bg: 'bg-emerald-50' },
              { icon: HiShieldCheck, title: 'Kondisi Prima', desc: 'Semua armada menjalani inspeksi ketat dan servis rutin sebelum disewakan.', color: 'text-amber-600', bg: 'bg-amber-50' },
              { icon: HiThumbUp, title: 'Dukungan 24/7', desc: 'Tim support kami siap membantu Anda kapanpun dibutuhkan, di manapun Anda berada.', color: 'text-purple-600', bg: 'bg-purple-50' }
            ].map((feature, idx) => (
              <div key={idx} className="card-premium p-8 group hover:-translate-y-2 animate-slide-up" style={{ animationDelay: `${idx * 100}ms` }}>
                <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3 ${feature.bg}`}>
                  <feature.icon className={`w-7 h-7 ${feature.color}`} />
                </div>
                <h3 className="text-xl font-outfit font-bold text-slate-900 mb-3">{feature.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 3. POPULAR CARS ===== */}
      <section className="py-24 bg-slate-50 relative border-y border-slate-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div className="max-w-2xl">
              <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Pilihan Favorit</span>
              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-slate-900 mb-4">
                Armada Paling Diminati
              </h2>
              <p className="text-slate-500">
                Jelajahi koleksi mobil terpopuler kami yang paling sering disewa oleh pelanggan kami
              </p>
            </div>
            <Link to="/cars" className="hidden md:inline-flex items-center gap-2 text-blue-600 font-bold hover:text-blue-800 transition-colors">
              Lihat Semua Koleksi <HiOutlineArrowRight />
            </Link>
          </div>

          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[1, 2, 3].map(i => <div key={i} className="h-96 bg-slate-200 animate-pulse rounded-2xl" />)}
            </div>
          ) : popularCars.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {popularCars.map(car => (
                <CarCard key={car.id} car={car} />
              ))}
            </div>
          ) : (
            <div className="text-center py-12 glass rounded-2xl">
              <p className="text-slate-500">Belum ada data mobil yang tersedia.</p>
            </div>
          )}

          <div className="mt-10 text-center md:hidden">
            <Link to="/cars" className="btn-secondary w-full justify-center">Lihat Semua Koleksi</Link>
          </div>
        </div>
      </section>

      {/* ===== 4. TESTIMONIALS ===== */}
      <section className="py-24 bg-white relative overflow-hidden">
        {/* Background blobs for depth */}
        <div className="absolute top-1/2 left-0 w-72 h-72 bg-blue-500/5 rounded-full blur-3xl -translate-y-1/2 -z-10" />
        <div className="absolute top-1/2 right-0 w-72 h-72 bg-purple-500/5 rounded-full blur-3xl -translate-y-1/2 -z-10" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <span className="text-blue-600 font-bold tracking-wider uppercase text-sm mb-2 block">Ulasan Pelanggan</span>
            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-slate-900">
              Apa Kata Mereka?
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              { name: 'Ikhsan ALfaridzi', role: 'Fullstack engineer', text: 'Sangat memuaskan! Mobil bersih dan wangi. Proses pengambilan dan pengembalian sangat cepat tanpa ribet.', rating: 5, avatar: 'https://i.pravatar.cc/150?img=11' },
              { name: 'Intan Sagana', role: 'Karyawan Swasta', text: 'Aplikasi mudah digunakan. Fitur upload bukti transfer sangat praktis. Customer service merespons dengan cepat!', rating: 5, avatar: 'https://i.pravatar.cc/150?img=5' },
              { name: 'Asep Stroberi', role: 'Traveler', text: 'Saya sewa mobil untuk liburan keluarga ke Bandung. Mobil tangguh dan bensin irit. Pasti akan sewa di sini lagi.', rating: 4, avatar: 'https://i.pravatar.cc/150?img=15' }
            ].map((review, idx) => (
              <div key={idx} className="glass p-8 rounded-3xl hover:-translate-y-2 transition-transform duration-300 relative border border-slate-100">
                <div className="flex text-amber-400 text-sm mb-4">
                  {[...Array(5)].map((_, i) => <HiStar key={i} className={i < review.rating ? '' : 'text-slate-200'} />)}
                </div>
                <p className="text-slate-600 italic mb-6 leading-relaxed">"{review.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={review.avatar} alt={review.name} className="w-12 h-12 rounded-full ring-2 ring-blue-100 object-cover" />
                  <div>
                    <p className="font-bold text-slate-900">{review.name}</p>
                    <p className="text-xs text-slate-500 font-medium">{review.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== 5. FINAL CTA ===== */}
      <section className="pb-24 pt-12 bg-white px-4">
        <div className="max-w-7xl mx-auto bg-premium-gradient rounded-[2.5rem] p-12 md:p-20 text-center relative overflow-hidden shadow-2xl">
          {/* Animated decorative rings */}
          <div className="absolute top-0 right-0 w-[40rem] h-[40rem] border-[40px] border-white/5 rounded-full -translate-y-1/2 translate-x-1/2 animate-spin" style={{ animationDuration: '40s' }} />
          <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] border-[30px] border-white/5 rounded-full translate-y-1/2 -translate-x-1/4 animate-spin" style={{ animationDuration: '30s', animationDirection: 'reverse' }} />
          
          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-4xl md:text-5xl font-outfit font-extrabold text-white mb-6 leading-tight">
              Mulai Perjalanan Anda? Gaskan!
            </h2>
            <p className="text-blue-100 text-lg md:text-xl mb-10 leading-relaxed">
              Mulai bersama kami, anda akan mendapatkan harga sewa yang tidak akan ditemukan di website lain
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <Link to="/register" className="btn-secondary !py-4 !px-8 text-lg font-bold shadow-xl hover:scale-105">
                Daftar Akun Gratis
              </Link>
              <Link to="/cars" className="btn-primary !bg-blue-800/40 hover:!bg-blue-800/60 border border-white/20 !py-4 !px-8 text-lg font-bold backdrop-blur-sm shadow-xl hover:scale-105">
                Lihat Armada
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Hero;
