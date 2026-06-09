import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import api from '../../utils/axios';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';

const ManageCategories = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);
  const [formData, setFormData] = useState({ name: '', description: '', icon: '' });

  useEffect(() => { fetchCategories(); }, []);

  const fetchCategories = async () => {
    try { const response = await api.get('/categories'); setCategories(response.data.data); }
    catch (error) { setError('Gagal memuat data kategori'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editingCategory) { await api.put(`/categories/${editingCategory.id}`, formData); setSuccess('Kategori diperbarui'); }
      else { await api.post('/categories', formData); setSuccess('Kategori ditambahkan'); }
      setShowModal(false); resetForm(); fetchCategories();
    } catch (error) { setError(error.response?.data?.message || 'Gagal menyimpan data'); }
  };

  const handleEdit = (category) => { setEditingCategory(category); setFormData({ name: category.name, description: category.description || '', icon: category.icon || '' }); setShowModal(true); };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus kategori ini?')) return;
    try { await api.delete(`/categories/${id}`); setSuccess('Kategori dihapus'); fetchCategories(); }
    catch (error) { setError('Gagal menghapus kategori'); }
  };

  const resetForm = () => { setEditingCategory(null); setFormData({ name: '', description: '', icon: '' }); };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-gray-800">Kelola Kategori</h1><button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center gap-2"><FaPlus /> Tambah Kategori</button></div>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {categories.map((category) => (
          <div key={category.id} className="card">
            <div className="flex items-center justify-between mb-4"><h3 className="text-lg font-semibold">{category.name}</h3><div className="flex gap-2"><button onClick={() => handleEdit(category)} className="text-blue-600 hover:text-blue-800"><FaEdit /></button><button onClick={() => handleDelete(category.id)} className="text-red-600 hover:text-red-800"><FaTrash /></button></div></div>
            <p className="text-gray-600">{category.description || 'Tidak ada deskripsi'}</p>
          </div>
        ))}
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingCategory ? 'Edit Kategori' : 'Tambah Kategori'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="input-label">Nama Kategori</label><input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required /></div>
          <div><label className="input-label">Deskripsi</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field" rows="3"></textarea></div>
          <div className="flex gap-3"><button type="submit" className="btn-primary flex-1"><FaSave className="mr-2" />Simpan</button><button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1"><FaTimes className="mr-2" />Batal</button></div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageCategories;