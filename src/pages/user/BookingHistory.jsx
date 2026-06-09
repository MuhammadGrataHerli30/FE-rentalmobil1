import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCalendarCheck, FaSpinner, FaCheckCircle, FaTimesCircle, FaCar, FaEye, FaUpload, FaTimes } from 'react-icons/fa';
import api from '../../utils/axios';
import { formatCurrency, formatDate } from '../../utils/formatDate';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';

const BookingHistory = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [showUpload, setShowUpload] = useState(false);
  const [uploadFile, setUploadFile] = useState(null);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try { const response = await api.get('/bookings/my-bookings'); setBookings(response.data.data); }
    catch (error) { setError('Gagal memuat data booking'); }
    finally { setLoading(false); }
  };

  const handleCancelBooking = async (bookingId) => {
    if (!window.confirm('Batalkan booking ini?')) return;
    try { await api.put(`/bookings/${bookingId}/cancel`); setSuccess('Booking dibatalkan'); fetchBookings(); }
    catch (error) { setError(error.response?.data?.message || 'Gagal membatalkan'); }
  };

  const handleUploadPayment = async (bookingId) => {
    if (!uploadFile) { setError('Pilih file bukti pembayaran'); return; }
    const formData = new FormData();
    formData.append('proof_image', uploadFile);
    try { await api.post(`/bookings/${bookingId}/payment-proof`, formData, { headers: { 'Content-Type': 'multipart/form-data' } }); setSuccess('Bukti pembayaran diupload'); setShowUpload(false); setUploadFile(null); fetchBookings(); }
    catch (error) { setError(error.response?.data?.message || 'Gagal upload'); }
  };

  const getStatusBadge = (status) => {
    const badges = { 'Pending': 'badge-warning', 'Confirmed': 'badge-info', 'Active': 'badge-info', 'Completed': 'badge-success', 'Cancelled': 'badge-danger', 'Rejected': 'badge-danger' };
    return badges[status] || 'badge-warning';
  };

  const filteredBookings = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Riwayat Booking</h1>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}

      <div className="flex gap-2 overflow-x-auto pb-2">
        {['all', 'Pending', 'Confirmed', 'Active', 'Completed', 'Cancelled'].map((tab) => (
          <button key={tab} onClick={() => setFilter(tab)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === tab ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>
            {tab === 'all' ? 'Semua' : tab}
          </button>
        ))}
      </div>

      {filteredBookings.length > 0 ? (
        <div className="space-y-4">
          {filteredBookings.map((booking) => (
            <div key={booking.id} className="card">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{booking.car?.brand} {booking.car?.model}</h3>
                    <span className={`badge ${getStatusBadge(booking.status)}`}>{booking.status}</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-sm text-gray-600">
                    <p>Kode: <span className="font-mono">{booking.booking_code}</span></p>
                    <p>{formatDate(booking.start_date)} - {formatDate(booking.end_date)}</p>
                    <p className="font-semibold">{formatCurrency(booking.total_price)}</p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => { setSelectedBooking(booking); setShowDetail(true); }} className="btn-secondary text-sm"><FaEye /> Detail</button>
                  {booking.status === 'Pending' && (
                    <>
                      <button onClick={() => { setSelectedBooking(booking); setShowUpload(true); }} className="btn-primary text-sm bg-green-600 hover:bg-green-700"><FaUpload /> Bayar</button>
                      <button onClick={() => handleCancelBooking(booking.id)} className="btn-danger text-sm"><FaTimes /> Batal</button>
                    </>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="text-center py-12 card">
          <FaCalendarCheck className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg mb-4">Tidak ada booking</p>
          <Link to="/cars" className="btn-primary">Booking Sekarang</Link>
        </div>
      )}

      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Detail Booking" size="lg">
        {selectedBooking && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Kode Booking</p><p className="font-semibold">{selectedBooking.booking_code}</p></div>
              <div><p className="text-sm text-gray-600">Status</p><span className={`badge ${getStatusBadge(selectedBooking.status)}`}>{selectedBooking.status}</span></div>
              <div><p className="text-sm text-gray-600">Tanggal Mulai</p><p className="font-semibold">{formatDate(selectedBooking.start_date)}</p></div>
              <div><p className="text-sm text-gray-600">Tanggal Selesai</p><p className="font-semibold">{formatDate(selectedBooking.end_date)}</p></div>
              <div><p className="text-sm text-gray-600">Total Hari</p><p className="font-semibold">{selectedBooking.total_days} Hari</p></div>
              <div><p className="text-sm text-gray-600">Total Harga</p><p className="font-semibold text-primary-600">{formatCurrency(selectedBooking.total_price)}</p></div>
            </div>
          </div>
        )}
      </Modal>

      <Modal isOpen={showUpload} onClose={() => setShowUpload(false)} title="Upload Bukti Pembayaran">
        <div className="space-y-4">
          <div><label className="input-label">Pilih File (JPG, PNG, WEBP)</label><input type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => setUploadFile(e.target.files[0])} className="input-field" /></div>
          <button onClick={() => handleUploadPayment(selectedBooking?.id)} className="btn-primary w-full">Upload</button>
        </div>
      </Modal>
    </div>
  );
};

export default BookingHistory;