import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../services/api';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  PieChart, Pie, Cell, Legend 
} from 'recharts';
import { HiTrendingUp, HiUsers, HiTruck, HiClipboardList, HiDownload } from 'react-icons/hi';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const response = await api.get('/dashboard/stats');
        setStats(response.data.data);
      } catch (error) {
        console.error('Error fetching stats:', error);
      }
      setLoading(false);
    };
    fetchStats();
  }, []);

  const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6'];

  const handleExport = async (format) => {
    try {
      const response = await api.get(`/reports/${format}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report-${new Date().getTime()}.${format}`);
      document.body.appendChild(link);
      link.click();
    } catch (error) {
      alert('Gagal mengunduh laporan');
    }
  };

  if (loading) return <div className="p-20 text-center font-outfit">Loading Dashboard...</div>;

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-transition">
      <div className="flex justify-between items-center mb-10">
        <div>
          <h1 className="text-4xl font-outfit font-extrabold text-slate-900">Dashboard Admin</h1>
          <p className="text-slate-500">Statistik dan performa bisnis penyewaan mobil Anda.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={() => handleExport('excel')} className="btn-secondary !py-2 !px-4 flex items-center gap-2">
            <HiDownload /> Excel
          </button>
          <button onClick={() => handleExport('pdf')} className="btn-primary !py-2 !px-4 flex items-center gap-2">
            <HiDownload /> PDF
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
        <Link to="/admin/cars" className="glass p-6 rounded-3xl border border-slate-100 hover:border-blue-500 hover:shadow-2xl transition-all group flex items-center gap-4">

          <div className="p-4 bg-blue-50 text-blue-600 rounded-2xl group-hover:scale-110 transition-transform">
            <HiTruck size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Kelola Armada</h3>
            <p className="text-xs text-slate-500">Tambah atau edit unit mobil</p>
          </div>
        </Link>
        <Link to="/admin/master" className="glass p-6 rounded-3xl border border-slate-100 hover:border-green-500 hover:shadow-2xl transition-all group flex items-center gap-4">
          <div className="p-4 bg-green-50 text-green-600 rounded-2xl group-hover:scale-110 transition-transform">
            <HiClipboardList size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Kelola Master</h3>
            <p className="text-xs text-slate-500">Kategori & Fasilitas</p>
          </div>
        </Link>
        <Link to="/admin/reports" className="glass p-6 rounded-3xl border border-slate-100 hover:border-purple-500 hover:shadow-2xl transition-all group flex items-center gap-4">
          <div className="p-4 bg-purple-50 text-purple-600 rounded-2xl group-hover:scale-110 transition-transform">
            <HiTrendingUp size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Laporan Bisnis</h3>
            <p className="text-xs text-slate-500">Analisis performa mendalam</p>
          </div>
        </Link>
        <Link to="/admin/bookings" className="glass p-6 rounded-3xl border border-slate-100 hover:border-orange-500 hover:shadow-2xl transition-all group flex items-center gap-4 md:col-span-3 lg:col-span-1">
          <div className="p-4 bg-orange-50 text-orange-600 rounded-2xl group-hover:scale-110 transition-transform">
            <HiClipboardList size={28} />
          </div>
          <div>
            <h3 className="font-bold text-slate-900">Kelola Pesanan</h3>
            <p className="text-xs text-slate-500">Konfirmasi & validasi booking</p>
          </div>
        </Link>
      </div>


      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        <div className="glass p-6 rounded-3xl border-l-4 border-blue-600 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-blue-50 text-blue-600 rounded-2xl">
              <HiTrendingUp size={24} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Total Pendapatan</span>
          </div>
          <p className="text-2xl font-outfit font-extrabold text-slate-900">
            {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(stats?.totalRevenue)}
          </p>
        </div>

        <div className="glass p-6 rounded-3xl border-l-4 border-green-600 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-2xl">
              <HiClipboardList size={24} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pemesanan</span>
          </div>
          <p className="text-2xl font-outfit font-extrabold text-slate-900">{stats?.totalBookings}</p>
        </div>

        <div className="glass p-6 rounded-3xl border-l-4 border-purple-600 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-purple-50 text-purple-600 rounded-2xl">
              <HiTruck size={24} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Armada Mobil</span>
          </div>
          <p className="text-2xl font-outfit font-extrabold text-slate-900">{stats?.totalCars}</p>
        </div>

        <div className="glass p-6 rounded-3xl border-l-4 border-orange-600 shadow-xl">
          <div className="flex justify-between items-start mb-4">
            <div className="p-3 bg-orange-50 text-orange-600 rounded-2xl">
              <HiUsers size={24} />
            </div>
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Pelanggan</span>
          </div>
          <p className="text-2xl font-outfit font-extrabold text-slate-900">{stats?.totalUsers}</p>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-8 mb-12">
        {/* Revenue Chart */}
        <div className="lg:col-span-2 glass p-8 rounded-3xl shadow-xl h-[400px]">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Tren Pendapatan Bulanan</h3>
          <ResponsiveContainer width="100%" height="85%">
            <BarChart data={stats?.monthlyRevenue || []}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <YAxis stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} />
              <Tooltip 
                contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                cursor={{ fill: '#f8fafc' }}
              />
              <Bar dataKey="total" fill="#3b82f6" radius={[6, 6, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Status Chart */}
        <div className="glass p-8 rounded-3xl shadow-xl h-[400px]">
          <h3 className="text-lg font-bold text-slate-900 mb-8">Distribusi Status Pesanan</h3>
          <ResponsiveContainer width="100%" height="80%">
            <PieChart>
              <Pie
                data={stats?.bookingStatus || []}
                innerRadius={60}
                outerRadius={80}
                paddingAngle={5}
                dataKey="count"
                nameKey="status"
              >
                {(stats?.bookingStatus || []).map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend verticalAlign="bottom" height={36}/>
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Recent Bookings Table */}
      <div className="glass overflow-hidden rounded-3xl shadow-xl border border-slate-100">
        <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-white/50">
          <h3 className="text-lg font-bold text-slate-900">Pesanan Terbaru</h3>
          <Link to="/admin/bookings" className="text-blue-600 text-sm font-semibold hover:underline">Lihat Semua</Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50">
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest pl-8">Pelanggan</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest">Unit Mobil</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-center">Status</th>
                <th className="p-4 text-xs font-bold text-slate-400 uppercase tracking-widest text-right pr-8">Harga</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {stats?.recentBookings?.map((booking) => (
                <tr key={booking.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4 pl-8">
                    <p className="font-bold text-slate-900">{booking.user?.name}</p>
                    <p className="text-xs text-slate-400">{new Date(booking.created_at).toLocaleDateString()}</p>
                  </td>
                  <td className="p-4">
                    <p className="text-sm font-semibold text-slate-700">{booking.car?.brand} {booking.car?.model}</p>
                  </td>
                  <td className="p-4 text-center">
                    <span className="badge-premium bg-slate-100 text-slate-600 inline-block">{booking.status}</span>
                  </td>
                  <td className="p-4 pr-8 text-right font-outfit font-bold text-slate-900">
                    {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(booking.total_price)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;