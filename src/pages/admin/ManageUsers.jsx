import React, { useState, useEffect } from 'react';
import { FaUser, FaToggleOn, FaToggleOff, FaEye } from 'react-icons/fa';
import api from '../../utils/axios';
import Alert from '../../components/common/Alert';
import Modal from '../../components/common/Modal';

const ManageUsers = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetail, setShowDetail] = useState(false);

  useEffect(() => { fetchUsers(); }, []);

  const fetchUsers = async () => {
    try { const response = await api.get('/users'); setUsers(response.data.data); }
    catch (error) { setError('Gagal memuat data user'); }
    finally { setLoading(false); }
  };

  const handleToggleStatus = async (userId, currentStatus) => {
    if (!window.confirm(`${currentStatus ? 'Nonaktifkan' : 'Aktifkan'} user ini?`)) return;
    try { await api.put(`/users/${userId}/status`, { is_active: !currentStatus }); setSuccess(`User ${currentStatus ? 'dinonaktifkan' : 'diaktifkan'}`); fetchUsers(); }
    catch (error) { setError('Gagal mengupdate status user'); }
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-800">Kelola User</h1>
      {error && <Alert type="error" message={error} onClose={() => setError('')} />}
      {success && <Alert type="success" message={success} onClose={() => setSuccess('')} />}
      <div className="table-container">
        <table className="table">
          <thead><tr><th>User</th><th>Email</th><th>Role</th><th>Status</th><th>Aksi</th></tr></thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td><div className="flex items-center space-x-3"><div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center"><FaUser className="text-gray-500" /></div><div><p className="font-semibold">{user.name}</p><p className="text-sm text-gray-500">{user.phone || '-'}</p></div></div></td>
                <td>{user.email}</td>
                <td><span className={`badge ${user.role?.name === 'Admin' ? 'badge-info' : 'badge-success'}`}>{user.role?.name}</span></td>
                <td><span className={`badge ${user.is_active ? 'badge-success' : 'badge-danger'}`}>{user.is_active ? 'Aktif' : 'Nonaktif'}</span></td>
                <td><div className="flex gap-2"><button onClick={() => { setSelectedUser(user); setShowDetail(true); }} className="text-blue-600 hover:text-blue-800"><FaEye /></button><button onClick={() => handleToggleStatus(user.id, user.is_active)} className={`text-xl ${user.is_active ? 'text-green-600' : 'text-red-600'}`}>{user.is_active ? <FaToggleOn /> : <FaToggleOff />}</button></div></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Modal isOpen={showDetail} onClose={() => setShowDetail(false)} title="Detail User">
        {selectedUser && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div><p className="text-sm text-gray-600">Nama</p><p className="font-semibold">{selectedUser.name}</p></div>
              <div><p className="text-sm text-gray-600">Email</p><p className="font-semibold">{selectedUser.email}</p></div>
              <div><p className="text-sm text-gray-600">Role</p><p className="font-semibold">{selectedUser.role?.name}</p></div>
              <div><p className="text-sm text-gray-600">Status</p><p className="font-semibold">{selectedUser.is_active ? 'Aktif' : 'Nonaktif'}</p></div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default ManageUsers;