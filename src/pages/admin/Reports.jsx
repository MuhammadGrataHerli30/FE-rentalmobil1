import React, { useState } from 'react';
import { FaFileExcel, FaFilePdf, FaDownload, FaCalendar } from 'react-icons/fa';
import api from '../../utils/axios';
import Alert from '../../components/common/Alert';

const Reports = () => {
  const [dateRange, setDateRange] = useState({ start_date: '', end_date: '' });
  const [status, setStatus] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleExport = async (type) => {
    setLoading(true); setError('');
    try {
      const params = new URLSearchParams();
      if (dateRange.start_date) params.append('start_date', dateRange.start_date);
      if (dateRange.end_date) params.append('end_date', dateRange.end_date);
      if (status) params.append('status', status);
      
      const response = await api.get(`/reports/${type}?${params}`, { responseType: 'blob' });
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `laporan-booking-${new Date().toISOString().split('T')[0]}.${type === 'excel' ? 'xlsx' : 'pdf'}`);
      document.body.appendChild(link); link.click(); link.remove();
      setSuccess(`Laporan ${type.toUpperCase()} berhasil diunduh!`);
    } catch (error) { setError(`Gagal mengekspor laporan ${type.toUpperCase()}`); }
    finally { setLoading(false); }
  };

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Laporan Booking</h1>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      
      <div className="card">
        <h3 className="text-lg font-semibold mb-4">Filter Laporan</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div><label className="input-label"><FaCalendar className="inline mr-2" />Tanggal Mulai</label><input type="date" value={dateRange.start_date} onChange={(e) => setDateRange({ ...dateRange, start_date: e.target.value })} className="input-field" /></div>
          <div><label className="input-label"><FaCalendar className="inline mr-2" />Tanggal Selesai</label><input type="date" value={dateRange.end_date} onChange={(e) => setDateRange({ ...dateRange, end_date: e.target.value })} className="input-field" /></div>
          <div><label className="input-label">Status Booking</label><select value={status} onChange={(e) => setStatus(e.target.value)} className="input-field"><option value="">Semua Status</option><option value="Pending">Pending</option><option value="Confirmed">Confirmed</option><option value="Active">Active</option><option value="Completed">Completed</option><option value="Cancelled">Cancelled</option></select></div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="card text-center">
          <FaFileExcel className="text-6xl text-green-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Export Excel</h3>
          <p className="text-gray-600 mb-4">Download laporan dalam format .xlsx</p>
          <button onClick={() => handleExport('excel')} disabled={loading} className="btn-primary bg-green-600 hover:bg-green-700 flex items-center justify-center mx-auto"><FaDownload className="mr-2" />{loading ? 'Memproses...' : 'Download Excel'}</button>
        </div>
        <div className="card text-center">
          <FaFilePdf className="text-6xl text-red-600 mx-auto mb-4" />
          <h3 className="text-xl font-bold mb-2">Export PDF</h3>
          <p className="text-gray-600 mb-4">Download laporan dalam format .pdf</p>
          <button onClick={() => handleExport('pdf')} disabled={loading} className="btn-primary bg-red-600 hover:bg-red-700 flex items-center justify-center mx-auto"><FaDownload className="mr-2" />{loading ? 'Memproses...' : 'Download PDF'}</button>
        </div>
      </div>
    </div>
  );
};

export default Reports;