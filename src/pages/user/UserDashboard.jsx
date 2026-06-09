import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { FaCar, FaCalendarCheck, FaSpinner, FaCheckCircle } from 'react-icons/fa';
import { HiPlay } from 'react-icons/hi';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import useToast from '../../hooks/useToast';
import ToastContainer from '../../components/common/Toast';

// ============================================================
// DASHBOARD USER - BimbimId
// Menampilkan: welcome banner, video YouTube panduan,
// statistik booking, dan tabel booking terbaru.
// ============================================================

const UserDashboard = () => {
  const { user } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const { toasts, showToast, dismissToast } = useToast();
  
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({ total: 0, pending: 0, active: 0, completed: 0 });

  useEffect(() => { 
    fetchBookings(); 
    
    // Cek jika ada pesan sukses dari halaman pembayaran/lainnya
    if (location.state?.successMessage) {
      showToast(location.state.successMessage, 'success');
      // Bersihkan state agar toast tidak muncul terus saat di-refresh
      window.history.replaceState({}, document.title);
    }
  }, [location.state]);

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my-bookings');
      const data = response.data.data;
      setBookings(data.slice(0, 5));
      setStats({
        total: data.length,
        pending: data.filter(b => b.status === 'Pending').length,
        active: data.filter(b => b.status === 'Active' || b.status === 'Confirmed').length,
        completed: data.filter(b => b.status === 'Completed').length
      });
    } catch (error) { console.error('Error fetching bookings:', error); }
    finally { setLoading(false); }
  };

  const getStatusBadge = (status) => {
    const badges = { 'Pending': 'badge-warning', 'Confirmed': 'badge-info', 'Active': 'badge-info', 'Completed': 'badge-success', 'Cancelled': 'badge-danger', 'Rejected': 'badge-danger' };
    return badges[status] || 'badge-warning';
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(amount);
  };

  const formatDate = (date) => {
    return new Date(date).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-8 page-transition">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      
      {/* ===== WELCOME BANNER ===== */}
      <div className="relative bg-premium-gradient rounded-3xl p-8 md:p-10 text-white shadow-xl overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-40 h-40 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2" />
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-outfit font-bold mb-2">
            Selamat Datang, {user?.name}! 👋
          </h1>
          <p className="text-blue-100 text-lg">Kelola booking dan lihat riwayat rental mobil Anda</p>
        </div>
      </div>

      {/* ===== VIDEO YOUTUBE PANDUAN ===== */}
      <div className="card-premium p-6 md:p-8 animate-slide-up">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-red-50 rounded-xl flex items-center justify-center">
            <HiPlay className="w-5 h-5 text-red-500" />
          </div>
          <div>
            <h2 className="text-xl font-outfit font-bold text-slate-900">Video Panduan</h2>
            <p className="text-sm text-slate-500">Pelajari cara menggunakan platform BimbimId</p>
          </div>
        </div>
        {/* 
          YOUTUBE EMBED RESPONSIVE
          Ganti VIDEO_ID_ANDA dengan ID video YouTube yang diinginkan.
          Contoh: jika URL = https://youtube.com/watch?v=dQw4w9WgXcQ
          maka VIDEO_ID = dQw4w9WgXcQ
        */}
        <div className="youtube-container rounded-2xl overflow-hidden shadow-lg">
          <iframe
            src="https://www.youtube.com/embed/dQw4w9WgXcQ?rel=0&modestbranding=1"
            title="Video Panduan BimbimId"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
        <p className="text-xs text-slate-400 mt-3 text-center">
          💡 Ganti VIDEO_ID di kode untuk menampilkan video Anda sendiri
        </p>
      </div>

      {/* ===== STATISTIK BOOKING ===== */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
        {[
          { label: 'Total Booking', value: stats.total, icon: FaCalendarCheck, color: 'text-blue-500', bg: 'bg-blue-50', border: 'border-blue-100' },
          { label: 'Menunggu', value: stats.pending, icon: FaSpinner, color: 'text-amber-500', bg: 'bg-amber-50', border: 'border-amber-100' },
          { label: 'Aktif', value: stats.active, icon: FaCar, color: 'text-emerald-500', bg: 'bg-emerald-50', border: 'border-emerald-100' },
          { label: 'Selesai', value: stats.completed, icon: FaCheckCircle, color: 'text-violet-500', bg: 'bg-violet-50', border: 'border-violet-100' }
        ].map((stat, index) => (
          <div key={index} className={`bg-white rounded-2xl border ${stat.border} p-5 md:p-6 hover:shadow-lg transition-all duration-300 hover:-translate-y-1`}>
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs md:text-sm text-slate-500 font-medium">{stat.label}</p>
                <p className="text-2xl md:text-3xl font-outfit font-bold text-slate-900 mt-1">{stat.value}</p>
              </div>
              <div className={`${stat.bg} p-3 rounded-xl`}>
                <stat.icon className={`text-lg md:text-xl ${stat.color}`} />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ===== TABEL BOOKING TERBARU ===== */}
      <div className="card-premium p-6 md:p-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-outfit font-bold text-slate-900">Booking Terbaru</h2>
          <Link to="/profile" className="text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center gap-1">
            Lihat Semua →
          </Link>
        </div>
        {bookings.length > 0 ? (
          <div className="overflow-x-auto -mx-6 md:-mx-8">
            <table className="table min-w-full">
              <thead>
                <tr>
                  <th className="pl-6 md:pl-8">Kode Booking</th>
                  <th>Mobil</th>
                  <th>Tanggal</th>
                  <th>Total</th>
                  <th className="pr-6 md:pr-8">Status</th>
                </tr>
              </thead>
              <tbody>
                {bookings.map((booking) => (
                  <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                    <td className="pl-6 md:pl-8 font-mono text-sm font-medium">{booking.booking_code}</td>
                    <td className="font-medium">{booking.car?.brand} {booking.car?.model}</td>
                    <td>
                      <div className="text-sm">
                        <p>{formatDate(booking.start_date)}</p>
                        <p className="text-slate-400">s/d {formatDate(booking.end_date)}</p>
                      </div>
                    </td>
                    <td className="font-semibold font-outfit">{formatCurrency(booking.total_price)}</td>
                    <td className="pr-6 md:pr-8">
                      <span className={`badge ${getStatusBadge(booking.status)}`}>{booking.status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <FaCalendarCheck className="text-3xl text-slate-300" />
            </div>
            <p className="text-slate-500 text-lg mb-6">Belum ada booking</p>
            <Link to="/cars" className="btn-primary">Booking Mobil Sekarang</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserDashboard;