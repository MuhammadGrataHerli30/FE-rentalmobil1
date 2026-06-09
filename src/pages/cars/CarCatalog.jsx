import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import CarCard from '../../components/cars/CarCard';
import { HiSearch, HiFilter, HiRefresh } from 'react-icons/hi';

const CarCatalog = () => {
  const [cars, setCars] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filters, setFilters] = useState({
    search: '',
    category: '',
    status: ''
  });

  const fetchCars = async () => {
    setLoading(true);
    try {
      const { search, category, status } = filters;
      let url = `/cars?search=${search}&category=${category}&status=${status}`;
      const response = await api.get(url);
      setCars(response.data.data);
    } catch (error) {
      console.error('Error fetching cars:', error);
    }
    setLoading(false);
  };

  const fetchCategories = async () => {
    try {
      const response = await api.get('/categories');
      setCategories(response.data.data);
    } catch (error) {
      console.error('Error fetching categories:', error);
    }
  };

  useEffect(() => {
    fetchCategories();
  }, []);

  useEffect(() => {
    const timer = setTimeout(() => {
      fetchCars();
    }, 500);
    return () => clearTimeout(timer);
  }, [filters]);

  const handleFilterChange = (e) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  const resetFilters = () => {
    setFilters({ search: '', category: '', status: '' });
  };

  return (
    <div className="pt-32 pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto page-transition">
      <div className="mb-12">
        <h1 className="text-4xl font-outfit font-extrabold text-slate-900 mb-4">Katalog Armada</h1>
        <p className="text-slate-500 max-w-2xl">Pilih mobil ideal Anda untuk perjalanan yang tak terlupakan. Kami menyediakan berbagai pilihan kendaraan dari ekonomi hingga mewah.</p>
      </div>

      {/* Filter Bar */}
      <div className="glass p-6 rounded-3xl mb-12 flex flex-col md:flex-row gap-6 items-end">
        <div className="flex-grow w-full">
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Cari Mobil</label>
          <div className="relative">
            <HiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
            <input 
              type="text" 
              name="search"
              placeholder="Cari brand atau model..." 
              className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"
              value={filters.search}
              onChange={handleFilterChange}
            />
          </div>
        </div>

        <div className="w-full md:w-48">
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Kategori</label>
          <div className="relative">
            <HiFilter className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <select 
              name="category"
              className="w-full pl-11 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none appearance-none font-medium text-slate-700"
              value={filters.category}
              onChange={handleFilterChange}
            >
              <option value="">Semua</option>
              {categories.map(cat => (
                <option key={cat.id} value={cat.id}>{cat.name}</option>
              ))}
            </select>
          </div>
        </div>

        <div className="w-full md:w-48">
          <label className="block text-sm font-semibold text-slate-700 mb-2 ml-1">Status</label>
          <select 
            name="status"
            className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-2xl focus:outline-none appearance-none font-medium text-slate-700"
            value={filters.status}
            onChange={handleFilterChange}
          >
            <option value="">Semua Status</option>
            <option value="Available">Tersedia</option>
            <option value="Rented">Disewa</option>
          </select>
        </div>

        <button 
          onClick={resetFilters}
          className="p-3.5 bg-slate-100 text-slate-600 rounded-2xl hover:bg-slate-200 transition-colors"
          title="Reset Filters"
        >
          <HiRefresh size={24} />
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[1, 2, 3, 4, 5, 6].map(i => (
            <div key={i} className="card-premium h-96 animate-pulse bg-slate-100 rounded-3xl" />
          ))}
        </div>
      ) : cars.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {cars.map(car => (
            <CarCard key={car.id} car={car} />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 glass rounded-3xl">
          <div className="mx-auto w-20 h-20 bg-slate-100 rounded-full flex items-center justify-center text-slate-400 mb-6">
            <HiSearch size={40} />
          </div>
          <h3 className="text-2xl font-outfit font-bold text-slate-900 mb-2">Mobil Tidak Ditemukan</h3>
          <p className="text-slate-500">Coba ubah kata kunci atau filter pencarian Anda.</p>
        </div>
      )}
    </div>
  );
};

export default CarCatalog;
