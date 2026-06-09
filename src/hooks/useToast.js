import { useState, useCallback } from 'react';

// ============================================================
// Custom Hook: useToast
// Mengelola state notifikasi toast (popup yang muncul sementara)
// ============================================================

let toastId = 0;

const useToast = () => {
  const [toasts, setToasts] = useState([]);

  // Menampilkan toast baru
  // type: 'success' | 'error' | 'warning' | 'info'
  const showToast = useCallback((message, type = 'info', duration = 4000) => {
    const id = ++toastId;
    const newToast = { id, message, type };
    
    setToasts(prev => [...prev, newToast]);

    // Auto-dismiss setelah durasi tertentu
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, duration);

    return id;
  }, []);

  // Dismiss toast secara manual
  const dismissToast = useCallback((id) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  return { toasts, showToast, dismissToast };
};

export default useToast;
