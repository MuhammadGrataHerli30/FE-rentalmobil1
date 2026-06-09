import React, { useState, useEffect } from 'react';
import api from '../../services/api';
import { HiPlus, HiPencil, HiTrash, HiCheck } from 'react-icons/hi';

const MasterManagement = () => {
  const [facilities, setFacilities] = useState([]);
  const [categories, setCategories] = useState([]);
  const [newFacility, setNewFacility] = useState({ name: '', icon: '', description: '' });
  const [newCategory, setNewCategory] = useState({ name: '', icon: '', description: '' });
  const [loading, setLoading] = useState(true);

  const fetchData = async () => {
    try {
      const [facRes, catRes] = await Promise.all([
        api.get('/facilities'),
        api.get('/categories')
      ]);
      setFacilities(facRes.data.data);
      setCategories(catRes.data.data);
    } catch (error) {
      console.error('Error fetching master data:', error);
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleAddFacility = async (e) => {
    e.preventDefault();
    try {
      await api.post('/facilities', newFacility);
      setNewFacility({ name: '', icon: '', description: '' });
      fetchData();
    } catch (error) {
      alert('Gagal menambah fasilitas');
    }
  };

  const handleAddCategory = async (e) => {
    e.preventDefault();
    try {
      await api.post('/categories', newCategory);
      setNewCategory({ name: '', icon: '', description: '' });
      fetchData();
    } catch (error) {
      alert('Gagal menambah kategori');
    }
  };

  const handleDeleteFacility = async (id) => {
    if (window.confirm('Yakin ingin menghapus fasilitas ini?')) {
      try {
        await api.delete(`/facilities/${id}`);
        fetchData();
      } catch (error) {
        alert('Gagal menghapus fasilitas');
      }
    }
  };

  if (loading) return <div className="p-20 text-center">Loading...</div>;

  return (
    <div className="pt-32 pb-20 px-4 max-w-7xl mx-auto page-transition">
      <h1 className="text-3xl font-outfit font-extrabold text-slate-900 mb-8">Manajemen Data Master</h1>
      
      <div className="grid lg:grid-cols-2 gap-12">
        {/* Facilities CRUD */}
        <div className="glass p-8 rounded-3xl shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-900">Daftar Fasilitas</h2>
            <span className="badge-premium bg-blue-100 text-blue-600">{facilities.length} Item</span>
          </div>

          <form onSubmit={handleAddFacility} className="mb-8 p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-wider">Tambah Fasilitas Baru</p>
            <div className="grid gap-4">
              <input 
                type="text" 
                placeholder="Nama Fasilitas (e.g. AC, GPS)" 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-blue-500/20"
                value={newFacility.name}
                onChange={e => setNewFacility({...newFacility, name: e.target.value})}
                required
              />
              <div className="flex gap-4">
                <button type="submit" className="btn-primary !py-2 flex items-center gap-2">
                  <HiPlus /> Tambah
                </button>
              </div>
            </div>
          </form>

          <div className="space-y-3">
            {facilities.map(f => (
              <div key={f.id} className="flex justify-between items-center p-4 bg-white rounded-2xl border border-slate-100 group hover:border-blue-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-50 text-blue-600 rounded-xl flex items-center justify-center">
                    <HiCheck size={20} />
                  </div>
                  <span className="font-semibold text-slate-700">{f.name}</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><HiPencil size={20}/></button>
                  <button onClick={() => handleDeleteFacility(f.id)} className="p-2 text-slate-400 hover:text-red-500 transition-colors"><HiTrash size={20}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Categories List */}
        <div className="glass p-8 rounded-3xl shadow-xl">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-xl font-bold text-slate-900">Kategori Mobil</h2>
            <span className="badge-premium bg-purple-100 text-purple-600">{categories.length} Item</span>
          </div>

          <form onSubmit={handleAddCategory} className="mb-8 p-6 bg-slate-50/50 rounded-2xl border border-dashed border-slate-200">
            <p className="text-sm font-bold text-slate-400 uppercase mb-4 tracking-wider">Tambah Kategori Baru</p>
            <div className="grid gap-4">
              <input 
                type="text" 
                placeholder="Nama Kategori (e.g. Luxury, SUV)" 
                className="w-full px-4 py-2 rounded-xl border border-slate-200 focus:ring-2 focus:ring-purple-500/20"
                value={newCategory.name}
                onChange={e => setNewCategory({...newCategory, name: e.target.value})}
                required
              />
              <button type="submit" className="btn-primary !bg-purple-600 !py-2 flex items-center gap-2">
                <HiPlus /> Tambah Kategori
              </button>
            </div>
          </form>

          <div className="grid grid-cols-1 gap-4">
            {categories.map(c => (
              <div key={c.id} className="p-4 bg-white rounded-2xl border border-slate-100 flex justify-between items-center group hover:border-purple-200 hover:shadow-md transition-all">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-50 text-purple-600 rounded-xl flex items-center justify-center">
                    <HiCheck size={20} />
                  </div>
                  <span className="font-semibold text-slate-700">{c.name}</span>
                </div>
                <div className="flex gap-2">
                  <button className="p-2 text-slate-400 hover:text-purple-600 transition-colors"><HiPencil size={20}/></button>
                  <button className="p-2 text-slate-400 hover:text-red-500 transition-colors"><HiTrash size={20}/></button>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};

export default MasterManagement;
