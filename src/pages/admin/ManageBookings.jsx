import React, { useState, useEffect } from 'react';
import { FaCheck, FaTimes, FaEye } from 'react-icons/fa';
import api from '../../utils/axios';
import { formatCurrency, formatDate } from '../../utils/formatDate';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';

const ManageBookings = () => {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [showDetail, setShowDetail] = useState(false);
  const [filter, setFilter] = useState('all');

  useEffect(() => { fetchBookings(); }, []);

  const fetchBookings = async () => {
    try { const response = await api.get('/bookings/all'); setBookings(response.data.data); }
    catch (error) { setError('Gagal memuat data booking'); }
    finally { setLoading(false); }
  };

  const handleUpdateStatus = async (bookingId, status) => {
    if (!window.confirm(`${status === 'Confirmed' ? 'Konfirmasi' : 'Tolak'} booking ini?`)) return;
    try { await api.put(`/bookings/${bookingId}/status`, { status }); setSuccess(`Booking ${status === 'Confirmed' ? 'dikonfirmasi' : 'ditolak'}`); fetchBookings(); }
    catch (error) { setError(error.response?.data?.message || 'Gagal mengupdate status'); }
  };

  const getStatusBadge = (status) => {
    const badges = { 'Pending': 'badge-warning', 'Confirmed': 'badge-info', 'Active': 'badge-info', 'Completed': 'badge-success', 'Cancelled': 'badge-danger', 'Rejected': 'badge-danger' };
    return badges[status] || 'badge-warning';
  };

  const filteredBookings = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Kelola Booking</h1>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {[{ key: 'all', label: 'Semua' }, { key: 'Pending', label: 'Menunggu' }, { key: 'Confirmed', label: 'Dikonfirmasi' }, { key: 'Active', label: 'Aktif' }, { key: 'Completed', label: 'Selesai' }].map((tab) => (
          <button key={tab.key} onClick={() => setFilter(tab.key)} className={`px-4 py-2 rounded-full text-sm font-medium transition ${filter === tab.key ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700 hover:bg-gray-300'}`}>{tab.label}</button>
        ))}
      </div>
      <div className="table-container">
        <table className="table">
          <thead><tr><th>Kode</th><th>Customer</th><th>Mobil</th><th>Tanggal</th><th>Total</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {filteredBookings.map((booking) => (
              <tr key={booking.id}>
                <td className="font-mono text-sm">{booking.booking_code}</td>
                <td>{booking.user?.name}</td>
                <td>{booking.car?.brand} {booking.car?.model}</td>
                <td><div className="text-sm"><p>{formatDate(booking.start_date)}</p><p className="text-gray-500">s/d {formatDate(booking.end_date)}</p></div></td>
                <td className="font-semibold">{formatCurrency(booking.total_price)}</td>
                <td><span className={`badge ${getStatusBadge(booking.status)}`}>{booking.status}</span></td>
                <td>
                  <div className="flex gap-2">
                    <button onClick={() => { setSelectedBooking(booking); setShowDetail(true); }} className="btn-secondary text-sm"><FaEye /> Detail</button>
                    {booking.status === 'Pending' && (
                      <>
                        <button onClick={() => handleUpdateStatus(booking.id, 'Confirmed')} className="btn-primary text-sm bg-green-600 hover:bg-green-700"><FaCheck /> Konfirmasi</button>
                        <button onClick={() => handleUpdateStatus(booking.id, 'Rejected')} className="btn-danger text-sm"><FaTimes /> Tolak</button>
                      </>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Detail Booking" size="lg">
        {selectedBooking && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Kode Booking</p><p className="font-semibold">{selectedBooking.booking_code}</p></div>
              <div><p className="text-sm text-gray-600">Status</p><span className={`badge ${getStatusBadge(selectedBooking.status)}`}>{selectedBooking.status}</span></div>
              <div><p className="text-sm text-gray-600">Customer</p><p className="font-semibold">{selectedBooking.user?.name}</p></div>
              <div><p className="text-sm text-gray-600">Mobil</p><p className="font-semibold">{selectedBooking.car?.brand} {selectedBooking.car?.model}</p></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManageBookings;