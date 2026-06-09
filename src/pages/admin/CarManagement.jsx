import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import {
  HiPlus, HiPencil, HiTrash, HiSearch, HiX, HiCheck,
  HiCamera, HiChevronDown, HiChevronUp, HiPhotograph, HiTag,
  HiCurrencyDollar, HiStatusOnline
} from 'react-icons/hi';
import { FaCar } from 'react-icons/fa';
import api from '../../services/api';
import useToast from '../../hooks/useToast';
import ToastContainer from '../../components/common/Toast';

const BASE_URL = 'http://localhost:5000';

const STATUS_COLORS = {
  Available:   'bg-emerald-100 text-emerald-700 border-emerald-200',
  Rented:      'bg-blue-100 text-blue-700 border-blue-200',
  Maintenance: 'bg-amber-100 text-amber-700 border-amber-200',
  Unavailable: 'bg-red-100 text-red-700 border-red-200',
};

// ─────────────────────────────────────────────
// Inline Edit Panel
// ─────────────────────────────────────────────
const EditPanel = ({ car, categories, facilities, onClose, onSaved, showToast }) => {
  const [form, setForm] = useState({
    brand:        car.brand,
    model:        car.model,
    year:         car.year,
    plate_number: car.plate_number,
    color:        car.color,
    capacity:     car.capacity,
    transmission: car.transmission,
    fuel_type:    car.fuel_type,
    price_per_day:car.price_per_day,
    status:       car.status,
    description:  car.description || '',
    category_id:  car.category_id,
    facility_ids: car.facilities?.map(f => f.id) || [],
  });

  // existing images from DB
  const [existingImages, setExistingImages] = useState(car.images || []);
  // new files to upload
  const [newFiles, setNewFiles]   = useState([]);
  const [newPreviews, setNewPreviews] = useState([]);
  const [saving, setSaving] = useState(false);
  const fileRef = useRef();

  // Cleanup blob URLs
  useEffect(() => {
    return () => newPreviews.forEach(p => URL.revokeObjectURL(p));
  }, [newPreviews]);

  const handleChange = e => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const toggleFacility = id => {
    setForm(prev => ({
      ...prev,
      facility_ids: prev.facility_ids.includes(id)
        ? prev.facility_ids.filter(f => f !== id)
        : [...prev.facility_ids, id],
    }));
  };

  const handleNewImages = e => {
    const files = Array.from(e.target.files);
    const total = existingImages.length + newFiles.length + files.length;
    if (total > 5) {
      showToast('Maksimal 5 gambar total!', 'warning');
      return;
    }
    const valid = files.filter(f => {
      if (f.size > 2 * 1024 * 1024) { showToast(`${f.name} melebihi 2MB`, 'warning'); return false; }
      if (!['image/jpeg','image/png','image/jpg'].includes(f.type)) { showToast(`${f.name} bukan JPG/PNG`, 'warning'); return false; }
      return true;
    });
    setNewFiles(prev => [...prev, ...valid]);
    setNewPreviews(prev => [...prev, ...valid.map(f => URL.createObjectURL(f))]);
    e.target.value = null;
  };

  const removeNewFile = i => {
    URL.revokeObjectURL(newPreviews[i]);
    setNewFiles(prev => prev.filter((_, idx) => idx !== i));
    setNewPreviews(prev => prev.filter((_, idx) => idx !== i));
  };

  const deleteExistingImage = async img => {
    try {
      await api.delete(`/cars/${car.id}/images/${img.id}`);
      setExistingImages(prev => prev.filter(x => x.id !== img.id));
      showToast('Gambar dihapus', 'success');
    } catch {
      showToast('Gagal menghapus gambar', 'error');
    }
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const data = new FormData();
      // Append all text fields
      Object.entries(form).forEach(([k, v]) => {
        if (k === 'facility_ids') {
          data.append(k, JSON.stringify(v));
        } else {
          data.append(k, v);
        }
      });
      newFiles.forEach(f => data.append('car_images', f));

      await api.put(`/cars/${car.id}`, data, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      showToast('Data mobil berhasil diperbarui!', 'success');
      onSaved();
    } catch (err) {
      showToast(err.response?.data?.message || 'Gagal menyimpan', 'error');
    } finally {
      setSaving(false);
    }
  };

  const totalImages = existingImages.length + newFiles.length;

  return (
    <div className="mt-4 bg-white rounded-2xl border border-blue-200 shadow-xl overflow-hidden animate-fade-in">
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-blue-600 to-indigo-600">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-white/20 rounded-lg flex items-center justify-center">
            <HiPencil className="text-white text-lg" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">Edit Mobil</p>
            <p className="text-blue-100 text-xs">{car.brand} {car.model} — {car.plate_number}</p>
          </div>
        </div>
        <button
          onClick={onClose}
          className="w-8 h-8 bg-white/20 hover:bg-white/30 rounded-lg flex items-center justify-center text-white transition-all"
        >
          <HiX />
        </button>
      </div>

      <div className="p-6 space-y-6">
        {/* ── Info Dasar ── */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <HiTag /> Informasi Dasar
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { label: 'Brand', name: 'brand', type: 'text', placeholder: 'Toyota' },
              { label: 'Model', name: 'model', type: 'text', placeholder: 'Avanza' },
              { label: 'Tahun', name: 'year', type: 'number', placeholder: '2023' },
              { label: 'Plat Nomor', name: 'plate_number', type: 'text', placeholder: 'B 1234 AB' },
              { label: 'Warna', name: 'color', type: 'text', placeholder: 'Hitam' },
              { label: 'Kapasitas', name: 'capacity', type: 'number', placeholder: '5' },
            ].map(f => (
              <div key={f.name}>
                <label className="block text-xs font-semibold text-slate-600 mb-1">{f.label}</label>
                <input
                  type={f.type}
                  name={f.name}
                  value={form[f.name]}
                  onChange={handleChange}
                  placeholder={f.placeholder}
                  className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
                />
              </div>
            ))}
          </div>
        </div>

        {/* ── Harga, Status, Transmisi, BBM, Kategori ── */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <HiCurrencyDollar /> Harga & Status
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Harga / Hari (Rp)</label>
              <input
                type="number"
                name="price_per_day"
                value={form.price_per_day}
                onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Status</label>
              <select name="status" value={form.status} onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all">
                <option value="Available">Available</option>
                <option value="Rented">Rented</option>
                <option value="Maintenance">Maintenance</option>
                <option value="Unavailable">Unavailable</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Transmisi</label>
              <select name="transmission" value={form.transmission} onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all">
                <option value="Manual">Manual</option>
                <option value="Automatic">Automatic</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Bahan Bakar</label>
              <select name="fuel_type" value={form.fuel_type} onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all">
                <option value="Petrol">Bensin</option>
                <option value="Diesel">Diesel</option>
                <option value="Electric">Listrik</option>
                <option value="Hybrid">Hybrid</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-600 mb-1">Kategori</label>
              <select name="category_id" value={form.category_id} onChange={handleChange}
                className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all">
                <option value="">Pilih Kategori</option>
                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
            </div>
          </div>
        </div>

        {/* ── Deskripsi ── */}
        <div>
          <label className="block text-xs font-semibold text-slate-600 mb-1">Deskripsi</label>
          <textarea
            name="description"
            value={form.description}
            onChange={handleChange}
            rows={3}
            className="w-full px-3 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/30 focus:border-blue-400 transition-all resize-none"
            placeholder="Jelaskan detail tentang mobil ini..."
          />
        </div>

        {/* ── Fasilitas ── */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3">Fasilitas</p>
          <div className="flex flex-wrap gap-2">
            {facilities.map(f => {
              const active = form.facility_ids.includes(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => toggleFacility(f.id)}
                  className={`px-3 py-1.5 rounded-lg border text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    active
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm shadow-blue-400/30'
                      : 'bg-white text-slate-600 border-slate-200 hover:border-blue-300'
                  }`}
                >
                  {active && <HiCheck className="text-xs" />}
                  {f.name}
                </button>
              );
            })}
          </div>
        </div>

        {/* ── Gambar ── */}
        <div>
          <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <HiPhotograph /> Foto Mobil ({totalImages}/5)
          </p>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mb-3">
            {/* Existing Images */}
            {existingImages.map(img => (
              <div key={img.id} className="relative group aspect-[4/3] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <img
                  src={`${BASE_URL}/uploads/cars/${img.image_path}`}
                  alt="car"
                  className="w-full h-full object-cover"
                  onError={e => { e.target.src = `https://ui-avatars.com/api/?name=Car&background=e2e8f0&color=64748b`; }}
                />
                {img.is_primary && (
                  <span className="absolute top-1 left-1 bg-blue-600 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">
                    Utama
                  </span>
                )}
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => deleteExistingImage(img)}
                    className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
                  >
                    <HiTrash className="text-xs" />
                  </button>
                </div>
              </div>
            ))}

            {/* New Previews */}
            {newPreviews.map((p, i) => (
              <div key={`new-${i}`} className="relative group aspect-[4/3] rounded-xl overflow-hidden border-2 border-dashed border-blue-300 shadow-sm">
                <img src={p} alt="new" className="w-full h-full object-cover" />
                <span className="absolute top-1 right-1 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded">Baru</span>
                <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                  <button
                    type="button"
                    onClick={() => removeNewFile(i)}
                    className="w-7 h-7 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 transition-all"
                  >
                    <HiX className="text-xs" />
                  </button>
                </div>
              </div>
            ))}

            {/* Add Button */}
            {totalImages < 5 && (
              <label className="aspect-[4/3] rounded-xl border-2 border-dashed border-slate-200 hover:border-blue-400 bg-slate-50 hover:bg-blue-50 flex flex-col items-center justify-center cursor-pointer transition-all group">
                <HiCamera className="text-2xl text-slate-400 group-hover:text-blue-500 transition-colors" />
                <span className="text-[10px] text-slate-400 group-hover:text-blue-500 mt-1 transition-colors">Tambah</span>
                <input
                  ref={fileRef}
                  type="file"
                  accept="image/jpeg,image/png,image/jpg"
                  multiple
                  className="hidden"
                  onChange={handleNewImages}
                />
              </label>
            )}
          </div>
        </div>

        {/* ── Actions ── */}
        <div className="flex items-center gap-3 pt-2 border-t border-slate-100">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl border border-slate-200 text-slate-600 text-sm font-semibold hover:bg-slate-50 transition-all"
          >
            Batal
          </button>
          <button
            type="button"
            onClick={handleSave}
            disabled={saving}
            className="flex-1 sm:flex-none px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-60 transition-all shadow-lg shadow-blue-500/30"
          >
            {saving ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                Menyimpan...
              </>
            ) : (
              <>
                <HiCheck />
                Simpan Perubahan
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

// ─────────────────────────────────────────────
// Car Row Card
// ─────────────────────────────────────────────
const CarCard = ({ car, categories, facilities, onDelete, showToast, onRefresh }) => {
  const [expanded, setExpanded] = useState(false);

  const primaryImg = car.images?.find(i => i.is_primary) || car.images?.[0];

  return (
    <div className="bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-md transition-all overflow-hidden">
      {/* ── Summary Row ── */}
      <div className="flex items-center gap-4 p-4">
        {/* Thumbnail */}
        <div className="w-16 h-16 flex-shrink-0 rounded-xl overflow-hidden bg-slate-100">
          {primaryImg ? (
            <img
              src={`${BASE_URL}/uploads/cars/${primaryImg.image_path}`}
              alt={car.model}
              className="w-full h-full object-cover"
              onError={e => { e.target.src = `https://ui-avatars.com/api/?name=${car.brand}&background=e2e8f0&color=64748b`; }}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-slate-300">
              <FaCar className="text-2xl" />
            </div>
          )}
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <p className="font-bold text-slate-800 truncate">{car.brand} {car.model} <span className="font-normal text-slate-400 text-sm">({car.year})</span></p>
          <div className="flex items-center gap-2 mt-1 flex-wrap">
            <span className="text-xs text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded">{car.plate_number}</span>
            <span className={`text-xs font-semibold px-2 py-0.5 rounded-full border ${STATUS_COLORS[car.status] || 'bg-slate-100 text-slate-600 border-slate-200'}`}>
              {car.status}
            </span>
            <span className="text-xs text-slate-500">{car.category?.name}</span>
          </div>
          <p className="text-sm font-bold text-blue-600 mt-1">
            Rp {Number(car.price_per_day).toLocaleString('id-ID')}<span className="font-normal text-slate-400">/hari</span>
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <button
            onClick={() => setExpanded(v => !v)}
            className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all ${
              expanded
                ? 'bg-blue-600 text-white shadow-lg shadow-blue-500/30'
                : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'
            }`}
          >
            <HiPencil />
            Edit
            {expanded ? <HiChevronUp className="text-xs" /> : <HiChevronDown className="text-xs" />}
          </button>
          <button
            onClick={() => onDelete(car.id)}
            className="w-8 h-8 rounded-xl bg-red-50 text-red-500 hover:bg-red-500 hover:text-white flex items-center justify-center transition-all"
          >
            <HiTrash className="text-sm" />
          </button>
        </div>
      </div>

      {/* ── Inline Edit Panel ── */}
      {expanded && (
        <div className="px-4 pb-4">
          <EditPanel
            car={car}
            categories={categories}
            facilities={facilities}
            onClose={() => setExpanded(false)}
            onSaved={() => { setExpanded(false); onRefresh(); }}
            showToast={showToast}
          />
        </div>
      )}
    </div>
  );
};

// ─────────────────────────────────────────────
// Main Component
// ─────────────────────────────────────────────
const CarManagement = () => {
  const { toasts, showToast, dismissToast } = useToast();
  const [cars, setCars]             = useState([]);
  const [categories, setCategories] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [statusFilter, setStatusFilter] = useState('');

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [carRes, catRes, facRes] = await Promise.all([
        api.get('/cars'),
        api.get('/categories'),
        api.get('/facilities'),
      ]);
      setCars(carRes.data.data);
      setCategories(catRes.data.data);
      setFacilities(facRes.data.data);
    } catch {
      showToast('Gagal memuat data', 'error');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { fetchAll(); }, []);

  const handleDelete = async id => {
    if (!window.confirm('Yakin ingin menghapus mobil ini? Tindakan ini tidak bisa dibatalkan.')) return;
    try {
      await api.delete(`/cars/${id}`);
      showToast('Mobil berhasil dihapus', 'success');
      fetchAll();
    } catch {
      showToast('Gagal menghapus mobil', 'error');
    }
  };

  const filtered = cars.filter(car => {
    const q = search.toLowerCase();
    const matchSearch = !q ||
      car.brand.toLowerCase().includes(q) ||
      car.model.toLowerCase().includes(q) ||
      car.plate_number.toLowerCase().includes(q);
    const matchStatus = !statusFilter || car.status === statusFilter;
    return matchSearch && matchStatus;
  });

  return (
    <div className="pt-28 pb-20 px-4 max-w-5xl mx-auto page-transition">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />

      {/* ── Header ── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="text-2xl font-outfit font-extrabold text-slate-900">Kelola Armada</h1>
          <p className="text-slate-500 text-sm mt-0.5">
            {cars.length} kendaraan terdaftar &bull; {cars.filter(c => c.status === 'Available').length} tersedia
          </p>
        </div>
        <Link
          to="/admin/cars/create"
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-sm font-bold shadow-lg shadow-blue-500/30 hover:opacity-90 transition-all"
        >
          <HiPlus className="text-lg" />
          Tambah Mobil Baru
        </Link>
      </div>

      {/* ── Filters ── */}
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1">
          <HiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={search}
            onChange={e => setSearch(e.target.value)}
            placeholder="Cari brand, model, plat nomor..."
            className="w-full pl-9 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 bg-white transition-all"
          />
        </div>
        <select
          value={statusFilter}
          onChange={e => setStatusFilter(e.target.value)}
          className="px-4 py-2.5 text-sm rounded-xl border border-slate-200 bg-white font-medium text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-400 transition-all"
        >
          <option value="">Semua Status</option>
          <option value="Available">Available</option>
          <option value="Rented">Rented</option>
          <option value="Maintenance">Maintenance</option>
          <option value="Unavailable">Unavailable</option>
        </select>
      </div>

      {/* ── Content ── */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="spinner" />
        </div>
      ) : filtered.length === 0 ? (
        <div className="text-center py-20">
          <FaCar className="text-6xl text-slate-200 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">
            {search || statusFilter ? 'Tidak ada mobil yang cocok dengan filter' : 'Belum ada armada. Tambahkan mobil pertama!'}
          </p>
          {!search && !statusFilter && (
            <Link to="/admin/cars/create" className="mt-4 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-bold hover:opacity-90 transition-all">
              <HiPlus /> Tambah Sekarang
            </Link>
          )}
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map(car => (
            <CarCard
              key={car.id}
              car={car}
              categories={categories}
              facilities={facilities}
              onDelete={handleDelete}
              showToast={showToast}
              onRefresh={fetchAll}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default CarManagement;
