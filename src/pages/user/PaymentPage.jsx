import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { HiOutlineCreditCard, HiOutlineQrcode, HiOutlineDocumentDuplicate, HiCheckCircle } from 'react-icons/hi';
import api from '../../services/api';
import useToast from '../../hooks/useToast';
import ToastContainer from '../../components/common/Toast';
import { formatCurrency } from '../../utils/formatDate';

const PaymentPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, showToast, dismissToast } = useToast();
  
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [paymentMethod, setPaymentMethod] = useState('Transfer Bank');
  const [isCopied, setIsCopied] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  useEffect(() => {
    fetchBookingDetail();
  }, [id]);

  const fetchBookingDetail = async () => {
    try {
      // Kita gunakan endpoint GET /bookings/:id yang sudah ada di backend
      const response = await api.get(`/bookings/${id}`);
      setBooking(response.data.data);
    } catch (error) {
      showToast('Gagal memuat detail tagihan', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleCopyRekening = () => {
    navigator.clipboard.writeText('15373873819712');
    setIsCopied(true);
    showToast('Nomor Rekening disalin!', 'success');
    setTimeout(() => setIsCopied(false), 3000);
  };

  const handleConfirmPayment = async () => {
    setIsConfirming(true);
    
    // Simulasi proses verifikasi ke backend atau langsung redirect
    // Di aplikasi nyata, kita akan POST ke backend: api.post(`/bookings/${id}/payment`)
    
    setTimeout(() => {
      // Mengirimkan state successMessage ke rute /dashboard melalui navigation state
      navigate('/dashboard', { 
        state: { 
          successMessage: 'Booking Armada Berhasil! Silakan tunggu konfirmasi pembayaran.' 
        } 
      });
    }, 1500);
  };

  if (loading) return <div className="flex justify-center items-center h-screen"><div className="spinner"></div></div>;
  if (!booking) return <div className="text-center py-20">Data booking tidak ditemukan.</div>;

  return (
    <div className="pt-32 pb-20 px-4 max-w-3xl mx-auto page-transition">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      
      <div className="text-center mb-10">
        <span className="badge-premium bg-amber-100 text-amber-700 mb-4 inline-block shadow-sm">
          Menunggu Pembayaran
        </span>
        <h1 className="text-3xl font-outfit font-extrabold text-slate-900 mb-2">Pilih Metode Pembayaran</h1>
        <p className="text-slate-500">Selesaikan pembayaran untuk mengkonfirmasi booking Anda</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {/* Kolom Kiri: Detail Tagihan */}
        <div className="md:col-span-1">
          <div className="card-premium p-6 sticky top-24">
            <h3 className="font-outfit font-bold text-slate-900 mb-4 border-b border-slate-100 pb-3">Ringkasan Tagihan</h3>
            <div className="space-y-3 mb-6">
              <div>
                <p className="text-xs text-slate-500 font-medium">Kode Booking</p>
                <p className="font-mono text-sm font-semibold text-slate-800">{booking.booking_code}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Armada</p>
                <p className="font-semibold text-slate-800 text-sm">{booking.car?.brand} {booking.car?.model}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 font-medium">Durasi</p>
                <p className="font-semibold text-slate-800 text-sm">{booking.total_days} Hari</p>
              </div>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl border border-blue-100">
              <p className="text-xs text-blue-600 font-bold uppercase tracking-wider mb-1">Total Pembayaran</p>
              <p className="text-2xl font-outfit font-extrabold text-blue-700">
                {formatCurrency(booking.total_price)}
              </p>
            </div>
          </div>
        </div>

        {/* Kolom Kanan: Pilihan Metode */}
        <div className="md:col-span-2 space-y-6">
          <div className="glass p-2 rounded-2xl flex border border-slate-200">
            <button 
              onClick={() => setPaymentMethod('Transfer Bank')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${paymentMethod === 'Transfer Bank' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <HiOutlineCreditCard size={20} /> Transfer Bank
            </button>
            <button 
              onClick={() => setPaymentMethod('QRIS')}
              className={`flex-1 py-3 px-4 rounded-xl font-semibold flex items-center justify-center gap-2 transition-all ${paymentMethod === 'QRIS' ? 'bg-white shadow-md text-blue-600' : 'text-slate-500 hover:bg-slate-50'}`}
            >
              <HiOutlineQrcode size={20} /> QRIS
            </button>
          </div>

          <div className="card-premium p-8">
            {paymentMethod === 'Transfer Bank' ? (
              <div className="animate-fade-in text-center">
                <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <span className="font-outfit font-extrabold text-xl">MANDIRI</span>
                </div>
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Transfer ke Bank Mandiri</h3>
                <p className="text-slate-500 mb-6 text-sm">PT Bimbim Rental Indonesia</p>
                
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 flex items-center justify-between group">
                  <div>
                    <p className="text-xs text-slate-500 text-left mb-1">Nomor Rekening</p>
                    <p className="text-2xl font-mono font-bold text-slate-800">153 738 738 19712</p>
                  </div>
                  <button 
                    onClick={handleCopyRekening}
                    className="p-3 bg-white border border-slate-200 rounded-xl hover:bg-blue-50 hover:text-blue-600 hover:border-blue-200 transition-all focus:outline-none"
                    title="Salin Rekening"
                  >
                    {isCopied ? <HiCheckCircle size={24} className="text-emerald-500" /> : <HiOutlineDocumentDuplicate size={24} />}
                  </button>
                </div>
              </div>
            ) : (
              <div className="animate-fade-in text-center">
                <h3 className="text-lg font-semibold text-slate-800 mb-2">Scan QRIS</h3>
                <p className="text-slate-500 mb-6 text-sm">Gunakan aplikasi M-Banking atau E-Wallet Anda</p>
                
                <div className="bg-white border-2 border-slate-100 rounded-3xl p-6 mx-auto w-64 h-64 shadow-inner flex items-center justify-center relative overflow-hidden">
                  {/* Placeholder QRIS Image - In real app, generate from API */}
                  <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/d/d0/QR_code_for_mobile_English_Wikipedia.svg" 
                    alt="QRIS Code" 
                    className="w-full h-full object-contain opacity-80"
                  />
                  <div className="absolute inset-0 ring-4 ring-inset ring-blue-500/10 rounded-3xl pointer-events-none"></div>
                </div>
                
                <p className="mt-6 text-slate-700 font-semibold flex justify-center items-center gap-2">
                  <HiOutlineQrcode className="text-blue-500" /> ID: <span className="font-mono text-lg">08580203189</span>
                </p>
              </div>
            )}

            <div className="mt-10 pt-8 border-t border-slate-100">
              <button 
                onClick={handleConfirmPayment}
                disabled={isConfirming}
                className="w-full btn-primary !py-4 text-lg shadow-xl shadow-blue-600/20 disabled:opacity-70 flex justify-center items-center gap-2"
              >
                {isConfirming ? (
                  <><div className="spinner !w-5 !h-5 !border-2 !border-white/30 !border-t-white"></div> Memproses...</>
                ) : (
                  'Saya Sudah Bayar'
                )}
              </button>
              <p className="text-xs text-center text-slate-400 mt-4">
                Pembayaran Anda akan diverifikasi secara manual oleh admin kami dalam 1x24 jam.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentPage;
