import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { useAuth } from '../../context/AuthContext';
import { HiUser, HiMail, HiPhone, HiLocationMarker, HiCloudUpload, HiCheckCircle, HiClock, HiXCircle, HiIdentification, HiCreditCard } from 'react-icons/hi';

const Profile = () => {
  const { user, logout, updateProfile } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [uploadLoading, setUploadLoading] = useState(null);
  const [avatarLoading, setAvatarLoading] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({
    name: '',
    phone: '',
    address: '',
    nik: '',
    driver_license_number: ''
  });
  const [updateLoading, setUpdateLoading] = useState(false);

  useEffect(() => {
    if (user) {
      setEditForm({
        name: user.name || '',
        phone: user.phone || '',
        address: user.address || '',
        nik: user.customer?.nik || '',
        driver_license_number: user.customer?.driver_license_number || ''
      });
    }
  }, [user]);

  const handleInputChange = (e) => {
    setEditForm({
      ...editForm,
      [e.target.name]: e.target.value
    });
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    setUpdateLoading(true);
    try {
      const formData = new FormData();
      formData.append('name', editForm.name);
      formData.append('phone', editForm.phone);
      formData.append('address', editForm.address);
      if (user?.role_name === 'User') {
        formData.append('nik', editForm.nik);
        formData.append('driver_license_number', editForm.driver_license_number);
      }

      const result = await updateProfile(formData);
      if (result.success) {
        alert('Profil berhasil diperbarui');
        setIsEditing(false);
      } else {
        alert(result.message || 'Gagal memperbarui profil');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat memperbarui profil');
    }
    setUpdateLoading(false);
  };

  const handleAvatarChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setAvatarLoading(true);
    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const result = await updateProfile(formData);
      if (result.success) {
        alert('Foto profil berhasil diperbarui');
      } else {
        alert(result.message || 'Gagal memperbarui foto profil');
      }
    } catch (error) {
      alert('Terjadi kesalahan saat mengunggah foto profil');
    }
    setAvatarLoading(false);
  };

  const fetchBookings = async () => {
    try {
      const response = await api.get('/bookings/my-bookings');
      setBookings(response.data.data);
    } catch (error) {
      console.error('Error fetching bookings:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const handleUploadProof = async (bookingId, file) => {
    if (!file) return;
    setUploadLoading(bookingId);
    
    const formData = new FormData();
    formData.append('proof_image', file);
    
    try {
      await api.post(`/bookings/${bookingId}/payment-proof`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      fetchBookings(); // Refresh bookings
    } catch (error) {
      alert('Gagal mengunggah bukti pembayaran');
    }
    setUploadLoading(null);
  };

  const getStatusBadge = (status) => {
    const badges = {
      'Pending': <span className="badge-premium bg-amber-100 text-amber-600 flex items-center gap-1"><HiClock /> Menunggu</span>,
      'Confirmed': <span className="badge-premium bg-blue-100 text-blue-600 flex items-center gap-1"><HiCheckCircle /> Dikonfirmasi</span>,
      'Active': <span className="badge-premium bg-green-100 text-green-600 flex items-center gap-1"><HiCheckCircle /> Aktif</span>,
      'Completed': <span className="badge-premium bg-slate-100 text-slate-600 flex items-center gap-1">Selesai</span>,
      'Cancelled': <span className="badge-premium bg-red-100 text-red-600 flex items-center gap-1"><HiXCircle /> Dibatalkan</span>,
      'Rejected': <span className="badge-premium bg-red-100 text-red-600 flex items-center gap-1"><HiXCircle /> Ditolak</span>
    };
    return badges[status] || status;
  };

  if (loading) return <div className="min-h-screen flex items-center justify-center font-outfit">Loading Profile...</div>;

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-transition">
      <div className="grid lg:grid-cols-3 gap-8">
        {/* User Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="glass p-8 rounded-3xl text-center border border-white shadow-xl">
            <div className="relative inline-block mb-6">
              <img 
                src={user?.avatar ? `http://localhost:5000/uploads/avatars/${user.avatar}` : 'https://via.placeholder.com/150'} 
                alt={user?.name} 
                className={`w-32 h-32 rounded-full border-4 border-white shadow-lg object-cover ${avatarLoading ? 'opacity-50' : ''}`}
              />
              <label 
                htmlFor="avatar-upload" 
                className={`absolute bottom-1 right-1 w-10 h-10 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-lg hover:bg-blue-700 transition-colors border-2 border-white cursor-pointer ${avatarLoading ? 'pointer-events-none opacity-50' : ''}`}
              >
                <HiCloudUpload size={20} />
              </label>
              <input 
                type="file"
                id="avatar-upload"
                className="hidden"
                accept="image/*"
                onChange={handleAvatarChange}
                disabled={avatarLoading}
              />
            </div>
            {isEditing ? (
              <form onSubmit={handleUpdateProfile} className="space-y-4 text-left border-t border-slate-100 pt-8">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nama Lengkap</label>
                  <input
                    type="text"
                    name="name"
                    value={editForm.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                    required
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nomor Telepon</label>
                  <input
                    type="text"
                    name="phone"
                    value={editForm.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Alamat</label>
                  <textarea
                    name="address"
                    value={editForm.address}
                    onChange={handleInputChange}
                    rows="2"
                    className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  />
                </div>
                {user?.role_name === 'User' && (
                  <>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">NIK (KTP)</label>
                      <input
                        type="text"
                        name="nik"
                        value={editForm.nik}
                        onChange={handleInputChange}
                        maxLength="16"
                        className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Nomor SIM</label>
                      <input
                        type="text"
                        name="driver_license_number"
                        value={editForm.driver_license_number}
                        onChange={handleInputChange}
                        className="w-full px-4 py-2 border rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                      />
                    </div>
                  </>
                )}
                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    disabled={updateLoading}
                    className="btn-primary flex-grow text-center !py-2 text-sm"
                  >
                    {updateLoading ? 'Menyimpan...' : 'Simpan'}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsEditing(false);
                      if (user) {
                        setEditForm({
                          name: user.name || '',
                          phone: user.phone || '',
                          address: user.address || '',
                          nik: user.customer?.nik || '',
                          driver_license_number: user.customer?.driver_license_number || ''
                        });
                      }
                    }}
                    className="btn-secondary flex-grow text-center !py-2 text-sm"
                  >
                    Batal
                  </button>
                </div>
              </form>
            ) : (
              <>
                <h2 className="text-2xl font-outfit font-bold text-slate-900">{user?.name}</h2>
                <p className="text-blue-600 font-medium mb-8">{user?.role?.name}</p>
                
                <div className="space-y-4 text-left border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-3 text-slate-600">
                    <HiMail className="text-blue-500" size={20} />
                    <span className="text-sm">{user?.email}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <HiPhone className="text-blue-500" size={20} />
                    <span className="text-sm">{user?.phone || '-'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-600">
                    <HiLocationMarker className="text-blue-500" size={20} />
                    <span className="text-sm">{user?.address || '-'}</span>
                  </div>
                  {user?.role_name === 'User' && (
                    <>
                      <div className="flex items-center gap-3 text-slate-600">
                        <HiIdentification className="text-blue-500" size={20} />
                        <span className="text-sm">NIK: {user?.customer?.nik || '-'}</span>
                      </div>
                      <div className="flex items-center gap-3 text-slate-600">
                        <HiCreditCard className="text-blue-500" size={20} />
                        <span className="text-sm">SIM: {user?.customer?.driver_license_number || '-'}</span>
                      </div>
                    </>
                  )}
                </div>
                
                <div className="space-y-2 mt-8">
                  <button onClick={() => setIsEditing(true)} className="btn-primary w-full">
                    Edit Profil
                  </button>
                  <button onClick={logout} className="btn-secondary w-full !text-red-500 hover:!bg-red-50 hover:!border-red-100">
                    Keluar Sesi
                  </button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Bookings List */}
        <div className="lg:col-span-2 space-y-6">
          <h2 className="text-2xl font-outfit font-bold text-slate-900 mb-6">Riwayat Pemesanan Saya</h2>
          
          {bookings.length === 0 ? (
            <div className="glass p-12 rounded-3xl text-center">
              <p className="text-slate-500">Anda belum memiliki pesanan.</p>
              <button onClick={() => navigate('/cars')} className="btn-primary mt-6">Sewa Mobil Sekarang</button>
            </div>
          ) : (
            <div className="space-y-4">
              {bookings.map((booking) => (
                <div key={booking.id} className="card-premium p-6 group">
                  <div className="flex flex-col md:flex-row gap-6">
                    <div className="w-full md:w-48 aspect-video rounded-2xl overflow-hidden shadow-md">
                      <img 
                        src={booking.car?.images?.[0] ? `http://localhost:5000/uploads/cars/${booking.car.images[0].image_path}` : 'https://via.placeholder.com/300x200'} 
                        className="w-full h-full object-cover"
                        alt="Car"
                      />
                    </div>
                    <div className="flex-grow flex flex-col justify-between">
                      <div>
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="text-xl font-bold text-slate-900">{booking.booking_code}</h3>
                          {getStatusBadge(booking.status)}
                        </div>
                        <p className="font-semibold text-slate-700">{booking.car?.brand} {booking.car?.model}</p>
                        <p className="text-sm text-slate-500 mt-1">Periode: {booking.start_date} s/d {booking.end_date}</p>
                        <p className="text-lg font-outfit font-bold text-blue-600 mt-2">
                          {new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 }).format(booking.total_price)}
                        </p>
                      </div>

                      {/* Payment Proof Upload Section */}
                      {booking.payment?.status === 'Pending' && booking.status !== 'Cancelled' && (
                        <div className="mt-4 pt-4 border-t border-slate-50">
                          <p className="text-xs font-bold text-slate-400 uppercase mb-3">Unggah Bukti Bayar</p>
                          <label className="relative btn-secondary !py-2 !px-4 flex items-center gap-2 cursor-pointer w-fit inline-flex">
                            <HiCloudUpload size={18} />
                            <span>{uploadLoading === booking.id ? 'Mengunggah...' : 'Pilih Berkas'}</span>
                            <input 
                              type="file" 
                              className="hidden" 
                              onChange={(e) => handleUploadProof(booking.id, e.target.files[0])}
                              disabled={uploadLoading === booking.id}
                              accept="image/*"
                            />
                          </label>
                        </div>
                      )}
                      
                      {booking.payment?.status === 'Paid' && (
                        <div className="mt-4 pt-4 border-t border-slate-50">
                          <span className="text-xs font-bold text-green-600 uppercase flex items-center gap-1">
                            <HiCheckCircle /> Bukti Pembayaran Sudah Diverifikasi
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Profile;