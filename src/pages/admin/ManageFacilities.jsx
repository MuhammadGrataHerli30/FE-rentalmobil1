import React, { useState, useEffect } from 'react';
import { FaPlus, FaEdit, FaTrash, FaSave, FaTimes } from 'react-icons/fa';
import api from '../../utils/axios';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';

const ManageFacilities = () => {
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingFacility, setEditingFacility] = useState(null);
  const [formData, setFormData] = useState({ name: '', icon: '', description: '' });

  useEffect(() => { fetchFacilities(); }, []);

  const fetchFacilities = async () => {
    try { const response = await api.get('/facilities'); setFacilities(response.data.data); }
    catch (error) { setError('Gagal memuat data fasilitas'); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); setError('');
    try {
      if (editingFacility) { await api.put(`/facilities/${editingFacility.id}`, formData); setSuccess('Fasilitas diperbarui'); }
      else { await api.post('/facilities', formData); setSuccess('Fasilitas ditambahkan'); }
      setShowModal(false); resetForm(); fetchFacilities();
    } catch (error) { setError(error.response?.data?.message || 'Gagal menyimpan data'); }
  };

  const handleEdit = (facility) => { setEditingFacility(facility); setFormData({ name: facility.name, icon: facility.icon || '', description: facility.description || '' }); setShowModal(true); };

  const handleDelete = async (id) => {
    if (!window.confirm('Hapus fasilitas ini?')) return;
    try { await api.delete(`/facilities/${id}`); setSuccess('Fasilitas dihapus'); fetchFacilities(); }
    catch (error) { setError('Gagal menghapus fasilitas'); }
  };

  const resetForm = () => { setEditingFacility(null); setFormData({ name: '', icon: '', description: '' }); };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between"><h1 className="text-2xl font-bold text-gray-800">Kelola Fasilitas</h1><button onClick={() => { resetForm(); setShowModal(true); }} className="btn-primary flex items-center gap-2"><FaPlus /> Tambah Fasilitas</button></div>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      <div className="table-container">
        <table className="table">
          <thead><tr><th>Nama</th><th>Icon</th><th>Deskripsi</th><th>Aksi</th></tr></thead>
          <tbody>
            {facilities.map((facility) => (
              <tr key={facility.id}>
                <td className="font-semibold">{facility.name}</td>
                <td>{facility.icon}</td>
                <td className="text-gray-600">{facility.description || '-'}</td>
                <td><div className="flex gap-2"><button onClick={() => handleEdit(facility)} className="text-blue-600 hover:text-blue-800"><FaEdit /></button><button onClick={() => handleDelete(facility.id)} className="text-red-600 hover:text-red-800"><FaTrash /></button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={showModal} onClose={() => setShowModal(false)} title={editingFacility ? 'Edit Fasilitas' : 'Tambah Fasilitas'}>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div><label className="input-label">Nama Fasilitas</label><input type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="input-field" required /></div>
          <div><label className="input-label">Icon (Font Awesome)</label><input type="text" value={formData.icon} onChange={(e) => setFormData({ ...formData, icon: e.target.value })} className="input-field" placeholder="fas fa-check" /></div>
          <div><label className="input-label">Deskripsi</label><textarea value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="input-field" rows="3"></textarea></div>
          <div className="flex gap-3"><button type="submit" className="btn-primary flex-1"><FaSave className="mr-2" />Simpan</button><button type="button" onClick={() => setShowModal(false)} className="btn-secondary flex-1"><FaTimes className="mr-2" />Batal</button></div>
        </form>
      </Modal>
    </div>
  );
};

export default ManageFacilities;