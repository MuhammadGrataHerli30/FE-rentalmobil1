import React from 'react';
import { Link } from 'react-router-dom';
import { HiEye, HiFlag, HiShieldCheck, HiLightningBolt, HiHeart, HiGlobe, HiOutlineArrowRight } from 'react-icons/hi';

// ============================================================
// HALAMAN TENTANG KAMI (ABOUT US)
// Menampilkan visi, misi, nilai perusahaan, dan CTA
// Layout profesional dengan glassmorphism dan animasi
// ============================================================

const AboutUs = () => {
  return (
    <div className="pt-24 pb-20">
      {/* ===== HERO SECTION ===== */}
      <section className="relative overflow-hidden bg-mesh">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl animate-blob" />
        <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-cyan-500/8 rounded-full blur-3xl animate-blob animate-delay-300" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 md:py-28 relative z-10">
          <div className="text-center max-w-3xl mx-auto animate-slide-up">
            <span className="badge-premium bg-blue-100 text-blue-600 mb-6 inline-block">Tentang Kami</span>
            <h1 className="text-4xl md:text-6xl font-outfit font-extrabold text-slate-900 mb-6 leading-tight">
              Menghadirkan <span className="text-gradient">Perjalanan Terbaik</span> Untuk Anda
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">
              BimbimId adalah platform rental mobil premium yang berkomitmen memberikan 
              pengalaman berkendara terbaik dengan layanan kelas dunia dan armada berkualitas tinggi.
            </p>
          </div>
        </div>
      </section>

      {/* ===== VISI & MISI ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="grid md:grid-cols-2 gap-8">
          {/* Kartu Visi */}
          <div className="glass p-10 rounded-3xl animate-slide-left group hover:shadow-2xl transition-all duration-500">
            <div className="w-16 h-16 bg-blue-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
              <HiEye className="w-8 h-8 text-blue-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl font-outfit font-bold text-slate-900 mb-4">Visi Kami</h2>
            <p className="text-slate-600 leading-relaxed">
              Menjadi platform rental mobil <strong>nomor satu di Indonesia</strong> yang mengutamakan 
              kenyamanan, keamanan, dan kepuasan pelanggan. Kami ingin setiap perjalanan menjadi 
              pengalaman yang tak terlupakan dengan standar pelayanan kelas dunia.
            </p>
          </div>

          {/* Kartu Misi */}
          <div className="glass p-10 rounded-3xl animate-slide-right group hover:shadow-2xl transition-all duration-500">
            <div className="w-16 h-16 bg-cyan-600/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-cyan-600 group-hover:text-white transition-all duration-300">
              <HiFlag className="w-8 h-8 text-cyan-600 group-hover:text-white transition-colors" />
            </div>
            <h2 className="text-2xl font-outfit font-bold text-slate-900 mb-4">Misi Kami</h2>
            <ul className="space-y-3 text-slate-600">
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                Menyediakan armada mobil yang terawat, bersih, dan selalu dalam kondisi prima.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                Menawarkan harga transparan tanpa biaya tersembunyi.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                Memberikan pelayanan pelanggan 24/7 yang responsif dan profesional.
              </li>
              <li className="flex items-start gap-3">
                <span className="w-2 h-2 bg-blue-500 rounded-full mt-2 flex-shrink-0" />
                Memudahkan proses pemesanan melalui platform digital yang modern.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ===== DESKRIPSI PLATFORM + STATISTIK ===== */}
      <section className="bg-slate-900 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <div className="animate-slide-left">
              <span className="badge-premium bg-blue-500/20 text-blue-400 mb-6 inline-block">Platform Kami</span>
              <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-6 leading-tight">
                Teknologi Modern untuk Pengalaman Rental yang Sempurna
              </h2>
              <p className="text-slate-400 leading-relaxed mb-6">
                BimbimId dibangun dengan teknologi terkini untuk memberikan pengalaman pengguna yang mulus. 
                Dari pemilihan mobil hingga pembayaran, semua dapat dilakukan secara online dengan cepat dan aman.
              </p>
              <p className="text-slate-400 leading-relaxed">
                Sistem kami dilengkapi konfirmasi instan, tracking real-time, dan dukungan pelanggan 
                yang siap membantu kapan saja. Kami percaya teknologi yang baik harus memudahkan, 
                bukan mempersulit.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-6 animate-slide-right">
              {[
                { value: '500+', label: 'Armada Mobil', color: 'from-blue-500 to-cyan-400' },
                { value: '10K+', label: 'Pelanggan Puas', color: 'from-violet-500 to-blue-400' },
                { value: '50+', label: 'Kota Terjangkau', color: 'from-emerald-500 to-teal-400' },
                { value: '4.9/5', label: 'Rating Pengguna', color: 'from-amber-500 to-orange-400' },
              ].map((stat, i) => (
                <div key={i} className="glass-dark p-8 rounded-2xl text-center group hover:scale-105 transition-transform duration-300">
                  <p className={`text-3xl md:text-4xl font-outfit font-extrabold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent mb-2`}>
                    {stat.value}
                  </p>
                  <p className="text-slate-400 text-sm font-medium">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ===== NILAI-NILAI PERUSAHAAN ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-16 animate-slide-up">
          <span className="badge-premium bg-blue-100 text-blue-600 mb-4 inline-block">Nilai Kami</span>
          <h2 className="text-3xl md:text-4xl font-outfit font-bold text-slate-900 mb-4">
            Prinsip yang Memandu Kami
          </h2>
          <p className="text-slate-500 max-w-2xl mx-auto">
            Setiap keputusan yang kami buat didasarkan pada nilai-nilai inti yang mengutamakan pelanggan.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {[
            {
              icon: HiShieldCheck,
              title: 'Keamanan',
              desc: 'Semua mobil diasuransi dan menjalani inspeksi rutin untuk keselamatan Anda.',
              color: 'bg-blue-50 text-blue-600',
            },
            {
              icon: HiLightningBolt,
              title: 'Kecepatan',
              desc: 'Proses booking instan dengan konfirmasi cepat tanpa perlu menunggu lama.',
              color: 'bg-amber-50 text-amber-600',
            },
            {
              icon: HiHeart,
              title: 'Kepedulian',
              desc: 'Tim support kami selalu siap 24/7 membantu setiap kebutuhan Anda.',
              color: 'bg-rose-50 text-rose-600',
            },
            {
              icon: HiGlobe,
              title: 'Jangkauan',
              desc: 'Layanan tersedia di 50+ kota di Indonesia dengan armada yang selalu tersedia.',
              color: 'bg-emerald-50 text-emerald-600',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="card-premium p-8 text-center group animate-slide-up"
              style={{ animationDelay: `${i * 100}ms` }}
            >
              <div className={`w-14 h-14 ${item.color} rounded-2xl flex items-center justify-center mx-auto mb-5 group-hover:scale-110 transition-transform`}>
                <item.icon className="w-7 h-7" />
              </div>
              <h3 className="text-lg font-outfit font-bold text-slate-900 mb-3">{item.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== CTA SECTION ===== */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-20">
        <div className="bg-premium-gradient rounded-3xl p-12 md:p-16 text-center relative overflow-hidden">
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
          
          <div className="relative z-10">
            <h2 className="text-3xl md:text-4xl font-outfit font-bold text-white mb-4">
              Siap Memulai Perjalanan?
            </h2>
            <p className="text-blue-100 max-w-xl mx-auto mb-8">
              Temukan mobil impian Anda dan nikmati pengalaman rental terbaik bersama BimbimId.
            </p>
            <Link to="/cars" className="inline-flex items-center gap-2 px-8 py-4 bg-white text-blue-600 rounded-2xl font-outfit font-bold shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all duration-300">
              Jelajahi Katalog <HiOutlineArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
