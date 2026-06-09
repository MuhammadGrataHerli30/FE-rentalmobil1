import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaCar, FaCalendar, FaMapMarkerAlt, FaMoneyBillWave } from 'react-icons/fa';
import api from '../../utils/axios';
import { formatCurrency } from '../../utils/formatDate';
import Alert from '../../components/common/Alert';

const BookingForm = () => {
  const { carId } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [formData, setFormData] = useState({ start_date: '', end_date: '', pickup_location: '', return_location: '', notes: '' });
  const [availability, setAvailability] = useState(null);

  useEffect(() => { fetchCarDetail(); }, [carId]);
  useEffect(() => { if (formData.start_date && formData.end_date) checkAvailability(); }, [formData.start_date, formData.end_date]);

  const fetchCarDetail = async () => {
    try { const response = await api.get(`/cars/${carId}`); setCar(response.data.data); }
    catch (error) { setError('Gagal memuat data mobil'); }
    finally { setLoading(false); }
  };

  const checkAvailability = async () => {
    try {
      const response = await api.get('/cars/check-availability', { params: { car_id: carId, start_date: formData.start_date, end_date: formData.end_date } });
      setAvailability(response.data.available);
    } catch (error) { console.error('Error checking availability:', error); }
  };

  const calculateTotal = () => {
    if (!formData.start_date || !formData.end_date || !car) return 0;
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);
    const days = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return days > 0 ? days * car.price_per_day : 0;
  };

  const calculateDays = () => {
    if (!formData.start_date || !formData.end_date) return 0;
    const start = new Date(formData.start_date);
    const end = new Date(formData.end_date);
    return Math.ceil((end - start) / (1000 * 60 * 60 * 24));
  };

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (calculateDays() < 1) { setError('Tanggal selesai harus setelah tanggal mulai'); return; }
    if (availability === false) { setError('Mobil tidak tersedia pada tanggal tersebut'); return; }
    setSubmitting(true);
    try {
      const response = await api.post('/bookings', { car_id: carId, ...formData });
      const bookingData = response.data.data;
      setSuccess('Booking berhasil dibuat! Mengalihkan ke pembayaran...');
      setTimeout(() => navigate(`/payment/${bookingData.id}`), 1500);
    } catch (error) { setError(error.response?.data?.message || 'Gagal membuat booking'); }
    finally { setSubmitting(false); }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;
  if (!car) return <div className="text-center py-12"><p className="text-gray-500">Mobil tidak ditemukan</p></div>;

  const totalDays = calculateDays();
  const totalPrice = calculateTotal();

  return (
    <div className="max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Form Booking Mobil</h1>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} />}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <div className="card">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div><label className="input-label"><FaCalendar className="inline mr-2" />Tanggal Mulai</label><input type="date" name="start_date" value={formData.start_date} onChange={handleChange} className="input-field" min={new Date().toISOString().split('T')[0]} required /></div>
                <div><label className="input-label"><FaCalendar className="inline mr-2" />Tanggal Selesai</label><input type="date" name="end_date" value={formData.end_date} onChange={handleChange} className="input-field" min={formData.start_date || new Date().toISOString().split('T')[0]} required /></div>
              </div>
              {availability !== null && (
                <div className={`p-4 rounded-lg ${availability ? 'bg-green-50 text-green-800' : 'bg-red-50 text-red-800'}`}>
                  {availability ? '✅ Mobil tersedia' : '❌ Mobil tidak tersedia'}
                </div>
              )}
              <div><label className="input-label"><FaMapMarkerAlt className="inline mr-2" />Lokasi Penjemputan</label><input type="text" name="pickup_location" value={formData.pickup_location} onChange={handleChange} className="input-field" placeholder="Alamat penjemputan" required /></div>
              <div><label className="input-label"><FaMapMarkerAlt className="inline mr-2" />Lokasi Pengembalian</label><input type="text" name="return_location" value={formData.return_location} onChange={handleChange} className="input-field" placeholder="Alamat pengembalian" required /></div>
              <div><label className="input-label">Catatan (Opsional)</label><textarea name="notes" value={formData.notes} onChange={handleChange} className="input-field" rows="3" placeholder="Catatan tambahan..."></textarea></div>
              <button type="submit" disabled={submitting || availability === false || totalDays < 1} className={`btn-primary w-full ${submitting || availability === false || totalDays < 1 ? 'opacity-50 cursor-not-allowed' : ''}`}>
                {submitting ? 'Memproses...' : 'Konfirmasi Booking'}
              </button>
            </form>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="card sticky top-24">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Detail Mobil</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3"><FaCar className="text-primary-600 text-2xl" /><div><p className="font-semibold">{car.brand} {car.model}</p><p className="text-sm text-gray-500">{car.year} • {car.plate_number}</p></div></div>
              <hr />
              <div><p className="text-sm text-gray-600">Harga per Hari</p><p className="text-xl font-bold text-primary-600">{formatCurrency(car.price_per_day)}</p></div>
              {totalDays > 0 && (
                <>
                  <div><p className="text-sm text-gray-600">Durasi Sewa</p><p className="font-semibold">{totalDays} Hari</p></div>
                  <hr />
                  <div><p className="text-sm text-gray-600">Total Pembayaran</p><p className="text-2xl font-bold text-primary-600"><FaMoneyBillWave className="inline mr-2" />{formatCurrency(totalPrice)}</p></div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookingForm;