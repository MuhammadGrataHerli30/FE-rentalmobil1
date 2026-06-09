import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { HiCheckCircle, HiCalendar, HiLocationMarker, HiOutlineInformationCircle } from 'react-icons/hi';

const CarDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookingData, setBookingData] = useState({
    start_date: '',
    end_date: '',
    pickup_location: '',
    return_location: '',
    notes: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });

  useEffect(() => {
    const fetchCar = async () => {
      try {
        const response = await api.get(`/cars/${id}`);
        setCar(response.data.data);
      } catch (error) {
        console.error('Error fetching car:', error);
      }
      setLoading(false);
    };
    fetchCar();
  }, [id]);

  const handleBooking = async (e) => {
    e.preventDefault();
    if (!user) {
      navigate('/login');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await api.post('/bookings', {
        car_id: id,
        ...bookingData
      });
      setMessage({ type: 'success', text: 'Pemesanan berhasil dibuat! Silakan unggah bukti pembayaran.' });
      setTimeout(() => navigate('/profile'), 3000);
    } catch (error) {
      setMessage({ type: 'error', text: error.response?.data?.message || 'Gagal membuat pemesanan' });
    }
    setIsSubmitting(false);
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-outfit text-xl">Loading...</div>;
  if (!car) return <div className="min-h-screen flex items-center justify-center">Car not found</div>;

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-transition">
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Gallery */}
        <div className="space-y-6">
          <div className="rounded-3xl overflow-hidden shadow-2xl bg-white border border-slate-100">
            <img 
              src={car.images?.[0] ? `http://localhost:5000/uploads/cars/${car.images[0].image_path}` : 'https://via.placeholder.com/800x600'} 
              alt={car.model}
              className="w-full h-full object-cover aspect-[4/3]"
            />
          </div>
          <div className="grid grid-cols-4 gap-4">
            {car.images?.slice(1).map((img, i) => (
              <div key={i} className="rounded-2xl overflow-hidden shadow-md border border-slate-100 aspect-square">
                <img src={`http://localhost:5000/uploads/cars/${img.image_path}`} alt="Gallery" className="w-full h-full object-cover" />
              </div>
            ))}
          </div>
        </div>

        {/* Info & Booking Form */}
        <div className="space-y-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <span className="badge-premium bg-blue-100 text-blue-600">{car.category?.name}</span>
              <span className={`badge-premium ${car.status === 'Available' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'}`}>
                {car.status === 'Available' ? 'Tersedia' : 'Disewa'}
              </span>
            </div>
            <h1 className="text-4xl font-outfit font-extrabold text-slate-900 mb-2">{car.brand} {car.model}</h1>
            <p className="text-slate-500 font-medium">Tahun {car.year} • {car.plate_number}</p>
          </div>

          <div className="glass p-8 rounded-3xl space-y-6">
            <h3 className="text-xl font-bold text-slate-900 flex items-center gap-2">
              <HiOutlineInformationCircle className="text-blue-600" /> Deskripsi & Fitur
            </h3>
            <p className="text-slate-600 leading-relaxed">{car.description}</p>
            
            <div className="grid grid-cols-2 gap-4">
              {car.facilities?.map(f => (
                <div key={f.id} className="flex items-center gap-2 text-slate-700">
                  <HiCheckCircle className="text-green-500" />
                  <span className="text-sm font-medium">{f.name}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Booking Form Card */}
          <div className="bg-white p-8 rounded-3xl shadow-xl border border-slate-100">
            <div className="flex justify-between items-end mb-8 border-b border-slate-50 pb-6">
              <div>
                <p className="text-sm text-slate-500 uppercase font-bold tracking-wider">Harga Sewa</p>
                <p className="text-3xl font-outfit font-extrabold text-blue-600">
                  {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(car.price_per_day)}
                  <span className="text-base text-slate-400 font-normal">/hari</span>
                </p>
              </div>
            </div>

            <form onSubmit={handleBooking} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tanggal Mulai</label>
                  <div className="relative">
                    <HiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="date" 
                      required
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      onChange={e => setBookingData({...bookingData, start_date: e.target.value})}
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Tanggal Selesai</label>
                  <div className="relative">
                    <HiCalendar className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input 
                      type="date" 
                      required
                      className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                      onChange={e => setBookingData({...bookingData, end_date: e.target.value})}
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-2 ml-1">Lokasi Penjemputan</label>
                <div className="relative">
                  <HiLocationMarker className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    required
                    placeholder="Contoh: Bandara Soekarno-Hatta"
                    className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                    onChange={e => setBookingData({...bookingData, pickup_location: e.target.value})}
                  />
                </div>
              </div>

              {message.text && (
                <div className={`p-4 rounded-2xl text-sm font-medium ${message.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {message.text}
                </div>
              )}

              <button 
                type="submit" 
                disabled={isSubmitting || car.status !== 'Available'}
                className="w-full btn-primary !py-4 shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Memproses...' : 'Pesan Sekarang'}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;
