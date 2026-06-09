import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { FaCar, FaSearch } from 'react-icons/fa';
import api from '../utils/axios';
import { formatCurrency } from '../utils/formatDate';

const CarList = () => {
  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({ search: '', category: '', transmission: '', fuel_type: '' });

  useEffect(() => { fetchCars(); fetchCategories(); }, [filters]);

  const fetchCars = async () => {
    try {
      const params = new URLSearchParams();
      if (filters.search) params.append('search', filters.search);
      if (filters.category) params.append('category', filters.category);
      const response = await api.get(`/cars?${params}`);
      let carsData = response.data.data;
      if (filters.transmission) carsData = carsData.filter(car => car.transmission === filters.transmission);
      if (filters.fuel_type) carsData = carsData.filter(car => car.fuel_type === filters.fuel_type);
      setCars(carsData);
    } catch (error) { console.error('Error fetching cars:', error); }
    finally { setLoading(false); }
  };

  const fetchCategories = async () => {
    try { const response = await api.get('/categories'); setCategories(response.data.data); }
    catch (error) { console.error('Error fetching categories:', error); }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12"><h1 className="section-title">Daftar Mobil</h1><p className="section-subtitle">Pilih mobil yang sesuai dengan kebutuhan Anda</p></div>
      
      <div className="bg-white rounded-xl shadow-md p-6 mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <FaSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input type="text" placeholder="Cari mobil..." value={filters.search} onChange={(e) => setFilters({ ...filters, search: e.target.value })} className="input-field pl-10" />
          </div>
          <select value={filters.category} onChange={(e) => setFilters({ ...filters, category: e.target.value })} className="input-field">
            <option value="">Semua Kategori</option>
            {categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}
          </select>
          <select value={filters.transmission} onChange={(e) => setFilters({ ...filters, transmission: e.target.value })} className="input-field">
            <option value="">Semua Transmisi</option>
            <option value="Manual">Manual</option><option value="Automatic">Automatic</option>
          </select>
          <select value={filters.fuel_type} onChange={(e) => setFilters({ ...filters, fuel_type: e.target.value })} className="input-field">
            <option value="">Semua BBM</option>
            <option value="Petrol">Bensin</option><option value="Diesel">Diesel</option><option value="Electric">Listrik</option><option value="Hybrid">Hybrid</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <div key={car.id} className="card card-hover overflow-hidden">
            <div className="relative h-48 bg-gray-200">
              {car.images?.[0] ? (
                <img src={`http://localhost:5000/uploads/cars/${car.images[0].image_path}`} alt={car.model} className="w-full h-full object-cover" />
              ) : (<div className="flex items-center justify-center h-full"><FaCar className="text-6xl text-gray-400" /></div>)}
              <div className="absolute top-2 right-2"><span className={`badge ${car.status === 'Available' ? 'badge-success' : 'badge-warning'}`}>{car.status}</span></div>
            </div>
            <div className="p-6">
              <div className="flex items-center justify-between mb-2"><h3 className="text-xl font-semibold">{car.brand} {car.model}</h3><span className="text-sm text-gray-500">{car.year}</span></div>
              <p className="text-gray-600 mb-4">{car.transmission} • {car.fuel_type} • {car.capacity} Kursi</p>
              <div className="flex items-center justify-between">
                <div><p className="text-2xl font-bold text-primary-600">{formatCurrency(car.price_per_day)}</p><p className="text-sm text-gray-500">per hari</p></div>
                <Link to={`/cars/${car.id}`} className="btn-primary">Detail</Link>
              </div>
            </div>
          </div>
        ))}
      </div>
      {cars.length === 0 && <div className="text-center py-12"><FaCar className="text-6xl text-gray-300 mx-auto mb-4" /><p className="text-xl text-gray-500">Tidak ada mobil tersedia</p></div>}
    </div>
  );
};

export default CarList;