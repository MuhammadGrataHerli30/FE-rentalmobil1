import React, { useEffect, useState } from 'react';
import { HiCheckCircle, HiXCircle, HiExclamation, HiInformationCircle, HiX } from 'react-icons/hi';

// ============================================================
// Komponen Toast - Notifikasi popup yang muncul sementara
// Mendukung 4 tipe: success, error, warning, info
// Muncul dari bawah dengan animasi slide-up
// ============================================================

const iconMap = {
  success: HiCheckCircle,
  error: HiXCircle,
  warning: HiExclamation,
  info: HiInformationCircle,
};

const styleMap = {
  success: 'bg-emerald-50 border-emerald-200 text-emerald-800',
  error: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
};

const iconColorMap = {
  success: 'text-emerald-500',
  error: 'text-red-500',
  warning: 'text-amber-500',
  info: 'text-blue-500',
};

const SingleToast = ({ toast, onDismiss }) => {
  const [isVisible, setIsVisible] = useState(false);
  const Icon = iconMap[toast.type] || HiInformationCircle;

  useEffect(() => {
    // Trigger animasi masuk setelah mount
    const timer = setTimeout(() => setIsVisible(true), 10);
    return () => clearTimeout(timer);
  }, []);

  const handleDismiss = () => {
    setIsVisible(false);
    setTimeout(() => onDismiss(toast.id), 300);
  };

  return (
    <div
      className={`
        flex items-center gap-3 px-5 py-4 rounded-2xl border shadow-lg backdrop-blur-sm
        transition-all duration-300 ease-out max-w-md w-full
        ${styleMap[toast.type]}
        ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}
      `}
    >
      <Icon className={`w-6 h-6 flex-shrink-0 ${iconColorMap[toast.type]}`} />
      <p className="flex-grow text-sm font-medium">{toast.message}</p>
      <button
        onClick={handleDismiss}
        className="flex-shrink-0 p-1 rounded-lg hover:bg-black/5 transition-colors"
      >
        <HiX className="w-4 h-4" />
      </button>
    </div>
  );
};

// Container: menampilkan semua toast bertumpuk dari bawah
const ToastContainer = ({ toasts, onDismiss }) => {
  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-[9999] flex flex-col-reverse gap-3">
      {toasts.map(toast => (
        <SingleToast key={toast.id} toast={toast} onDismiss={onDismiss} />
      ))}
    </div>
  );
};

export default ToastContainer;
