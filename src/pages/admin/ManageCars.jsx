import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaPlus, FaEdit, FaTrash, FaCar, FaSearch } from 'react-icons/fa';
import api from '../../utils/axios';
import { formatCurrency } from '../../utils/formatDate';
import Alert from '../../components/common/Alert';

const ManageCars = () => {
  const [cars, setCars] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => { fetchCars(); }, []);

  const fetchCars = async () => {
    try { const response = await api.get('/cars'); setCars(response.data.data); }
    catch (error) { setError('Gagal memuat data mobil'); }
    finally { setLoading(false); }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus mobil ini?')) return;
    try { await api.delete(`/cars/${id}`); setSuccess('Mobil berhasil dihapus'); fetchCars(); }
    catch (error) { setError('Gagal menghapus mobil'); }
  };

  const filteredCars = cars.filter(car => car.brand.toLowerCase().includes(search.toLowerCase()) || car.model.toLowerCase().includes(search.toLowerCase()) || car.plate_number.toLowerCase().includes(search.toLowerCase()));

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-gray-800">Kelola Mobil</h1><Link to="/admin/cars/add" className="btn-primary flex items-center gap-2"><FaPlus /> Tambah Mobil</Link></div>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      <div className="relative max-w-md"><FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" /><input type="text" placeholder="Cari mobil..." value={search} onChange={(e) => setSearch(e.target.value)} className="input-field pl-10" /></div>
      <div className="table-container">
        <table className="table">
          <thead><tr><th>Mobil</th><th>Kategori</th><th>Plat</th><th>Harga/Hari</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {filteredCars.map((car) => (
              <tr key={car.id}>
                <td><div className="flex items-center space-x-3"><div className="w-12 h-12 bg-gray-200 rounded-lg overflow-hidden">{car.images?.[0] ? <img src={`http://localhost:5000/uploads/cars/${car.images[0].image_path}`} alt={car.model} className="w-full h-full object-cover" /> : <FaCar className="w-full h-full p-2 text-gray-400" />}</div><div><p className="font-semibold">{car.brand} {car.model}</p><p className="text-sm text-gray-500">{car.year}</p></div></div></td>
                <td>{car.category?.name || '-'}</td>
                <td className="font-mono">{car.plate_number}</td>
                <td className="font-semibold">{formatCurrency(car.price_per_day)}</td>
                <td><span className={`badge ${car.status === 'Available' ? 'badge-success' : 'badge-warning'}`}>{car.status}</span></td>
                <td><div className="flex gap-2"><Link to={`/admin/cars/edit/${car.id}`} className="btn-secondary text-sm"><FaEdit /> Edit</Link><button onClick={() => handleDelete(car.id)} className="btn-danger text-sm"><FaTrash /> Hapus</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {filteredCars.length === 0 && <div className="text-center py-12"><FaCar className="text-6xl text-gray-300 mx-auto mb-4" /><p className="text-gray-500">Tidak ada data mobil</p></div>}
    </div>
  );
};

export default ManageCars;