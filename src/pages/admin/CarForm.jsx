import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaSave, FaArrowLeft, FaUpload, FaTimes } from 'react-icons/fa';
import api from '../../services/api';
import useToast from '../../hooks/useToast';
import ToastContainer from '../../components/common/Toast';

const CarForm = () => {
  const { id } = useParams();
  const isEdit = !!id;
  const navigate = useNavigate();
  const { toasts, showToast, dismissToast } = useToast();

  const [formData, setFormData] = useState({ 
    brand: '', model: '', year: new Date().getFullYear(), plate_number: '', 
    color: '', capacity: 5, transmission: 'Manual', fuel_type: 'Petrol', 
    price_per_day: '', status: 'Available', description: '', features: [], 
    category_id: '', facility_ids: [] 
  });
  
  const [images, setImages] = useState([]);
  const [previews, setPreviews] = useState([]);
  const [categories, setCategories] = useState([]);
  const [facilities, setFacilities] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => { 
    fetchCategories(); 
    fetchFacilities(); 
    if (isEdit) fetchCar(); 
  }, [id]);

  // Clean up ObjectURLs untuk menghindari memory leak
  useEffect(() => {
    return () => {
      previews.forEach(preview => {
        if (preview.url.startsWith('blob:')) URL.revokeObjectURL(preview.url);
      });
    };
  }, [previews]);

  const fetchCar = async () => {
    try {
      const response = await api.get(`/cars/${id}`);
      const car = response.data.data;
      setFormData({ 
        brand: car.brand, model: car.model, year: car.year, 
        plate_number: car.plate_number, color: car.color, capacity: car.capacity, 
        transmission: car.transmission, fuel_type: car.fuel_type, 
        price_per_day: car.price_per_day, status: car.status, 
        description: car.description || '', features: car.features || [], 
        category_id: car.category_id, facility_ids: car.facilities?.map(f => f.id) || [] 
      });

      // Load existing images if editing
      if (car.images && car.images.length > 0) {
        setPreviews(car.images.map(img => ({
          url: `http://localhost:5000/uploads/cars/${img.image_path}`,
          isExisting: true,
          id: img.id
        })));
      }
    } catch (error) { 
      showToast('Gagal memuat data mobil', 'error'); 
    }
  };

  const fetchCategories = async () => {
    try { 
      const response = await api.get('/categories'); 
      setCategories(response.data.data); 
    } catch (error) { 
      console.error('Error fetching categories:', error); 
    }
  };

  const fetchFacilities = async () => {
    try { 
      const response = await api.get('/facilities'); 
      setFacilities(response.data.data); 
    } catch (error) { 
      console.error('Error fetching facilities:', error); 
    }
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    if (type === 'checkbox' && name === 'facility_ids') {
      const facilityId = parseInt(value);
      setFormData(prev => ({ 
        ...prev, 
        facility_ids: checked 
          ? [...prev.facility_ids, facilityId] 
          : prev.facility_ids.filter(id => id !== facilityId) 
      }));
    } else { 
      setFormData({ ...formData, [name]: value }); 
    }
  };

  const handleImageChange = (e) => { 
    const files = Array.from(e.target.files); 
    
    // Validasi jumlah file maks 5
    if (images.length + files.length > 5) {
      showToast('Maksimal 5 gambar diperbolehkan!', 'warning');
      return;
    }

    // Validasi ukuran & tipe (Opsional di frontend sbg UX yang baik)
    const validFiles = files.filter(file => {
      if (file.size > 2 * 1024 * 1024) {
        showToast(`File ${file.name} melebihi 2MB!`, 'warning');
        return false;
      }
      if (!['image/jpeg', 'image/png', 'image/jpg'].includes(file.type)) {
        showToast(`File ${file.name} format tidak valid! (Hanya JPG/PNG)`, 'warning');
        return false;
      }
      return true;
    });

    setImages(prev => [...prev, ...validFiles]); 
    
    const newPreviews = validFiles.map(file => ({
      url: URL.createObjectURL(file),
      isExisting: false,
      file: file
    }));
    
    setPreviews(prev => [...prev, ...newPreviews]); 
  };

  const removeImage = (indexToRemove) => {
    const target = previews[indexToRemove];
    
    // Jika gambar sudah ada di DB (saat mode Edit)
    if (target.isExisting) {
      // Logic untuk hapus gambar lama dari DB bisa ditambahkan di sini
      // Untuk sekarang kita hanya sembunyikan dari view
    } else {
      // Hapus dari state images (file baru)
      setImages(prev => prev.filter((_, i) => prev.findIndex(file => file === target.file) !== i));
    }
    
    setPreviews(prev => prev.filter((_, i) => i !== indexToRemove));
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); 
    setLoading(true);
    
    const form = new FormData();
    Object.keys(formData).forEach(key => { 
      if (key === 'features' || key === 'facility_ids') {
        form.append(key, JSON.stringify(formData[key])); 
      } else {
        form.append(key, formData[key]); 
      }
    });
    
    images.forEach(image => form.append('car_images', image));
    
    try {
      if (isEdit) { 
        await api.put(`/cars/${id}`, form, { 
          headers: { 'Content-Type': 'multipart/form-data' } 
        }); 
        showToast('Mobil berhasil diperbarui!', 'success');
        setTimeout(() => navigate('/admin/cars'), 1500);
      } else { 
        await api.post('/cars', form, { 
          headers: { 'Content-Type': 'multipart/form-data' } 
        }); 
        showToast('Mobil berhasil ditambahkan!', 'success'); 
        setTimeout(() => navigate('/admin/cars'), 1500); 
      }
    } catch (error) { 
      const errorMsg = error.response?.data?.message || 'Gagal menyimpan data';
      showToast(errorMsg, 'error'); 
    } finally { 
      setLoading(false); 
    }
  };

  return (
    <div className="max-w-4xl mx-auto pb-20">
      <ToastContainer toasts={toasts} onDismiss={dismissToast} />
      
      <div className="flex items-center gap-4 mb-6 pt-6">
        <button onClick={() => navigate('/admin/cars')} className="w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-md text-gray-600 hover:text-blue-600 hover:shadow-lg transition-all">
          <FaArrowLeft />
        </button>
        <h1 className="text-3xl font-outfit font-bold text-gray-800">
          {isEdit ? 'Edit Mobil' : 'Tambah Mobil Baru'}
        </h1>
      </div>
      
      <form onSubmit={handleSubmit} className="card-premium p-8 space-y-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div><label className="input-label">Brand</label><input type="text" name="brand" value={formData.brand} onChange={handleChange} className="input-field" placeholder="Misal: Toyota" required /></div>
          <div><label className="input-label">Model</label><input type="text" name="model" value={formData.model} onChange={handleChange} className="input-field" placeholder="Misal: Avanza Veloz" required /></div>
          <div><label className="input-label">Tahun</label><input type="number" name="year" value={formData.year} onChange={handleChange} className="input-field" required /></div>
          <div><label className="input-label">Plat Nomor</label><input type="text" name="plate_number" value={formData.plate_number} onChange={handleChange} className="input-field" placeholder="Misal: B 1234 CD" required /></div>
          <div><label className="input-label">Warna</label><input type="text" name="color" value={formData.color} onChange={handleChange} className="input-field" required /></div>
          <div><label className="input-label">Kapasitas (Orang)</label><input type="number" name="capacity" value={formData.capacity} onChange={handleChange} className="input-field" min="2" max="20" required /></div>
          <div><label className="input-label">Transmisi</label><select name="transmission" value={formData.transmission} onChange={handleChange} className="input-field"><option value="Manual">Manual</option><option value="Automatic">Automatic</option></select></div>
          <div><label className="input-label">Bahan Bakar</label><select name="fuel_type" value={formData.fuel_type} onChange={handleChange} className="input-field"><option value="Petrol">Bensin</option><option value="Diesel">Diesel</option><option value="Electric">Listrik</option><option value="Hybrid">Hybrid</option></select></div>
          <div><label className="input-label">Harga per Hari (Rp)</label><input type="number" name="price_per_day" value={formData.price_per_day} onChange={handleChange} className="input-field" placeholder="Misal: 350000" required /></div>
          <div><label className="input-label">Status</label><select name="status" value={formData.status} onChange={handleChange} className="input-field"><option value="Available">Tersedia</option><option value="Rented">Disewa</option><option value="Maintenance">Perbaikan</option><option value="Unavailable">Tidak Tersedia</option></select></div>
          <div className="md:col-span-2"><label className="input-label">Kategori</label><select name="category_id" value={formData.category_id} onChange={handleChange} className="input-field" required><option value="">Pilih Kategori</option>{categories.map(cat => <option key={cat.id} value={cat.id}>{cat.name}</option>)}</select></div>
        </div>
        
        <div>
          <label className="input-label">Deskripsi Lengkap</label>
          <textarea name="description" value={formData.description} onChange={handleChange} className="input-field" rows="4" placeholder="Jelaskan detail tentang mobil ini..."></textarea>
        </div>
        
        <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100">
          <label className="input-label mb-4">Fasilitas Mobil</label>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {facilities.map(facility => (
              <label key={facility.id} className="flex items-center space-x-3 cursor-pointer group">
                <input 
                  type="checkbox" 
                  name="facility_ids" 
                  value={facility.id} 
                  checked={formData.facility_ids.includes(facility.id)} 
                  onChange={handleChange} 
                  className="w-5 h-5 text-blue-600 rounded border-gray-300 focus:ring-blue-500 transition-all" 
                />
                <span className="text-sm font-medium text-slate-700 group-hover:text-blue-600 transition-colors">{facility.name}</span>
              </label>
            ))}
          </div>
        </div>
        
        <div>
          <label className="input-label flex items-center justify-between">
            <span><FaUpload className="inline mr-2 text-blue-500" />Foto Mobil (Maks. 5 File, JPG/PNG, Maks 2MB)</span>
            <span className="text-xs text-slate-400 font-normal">{previews.length}/5 diunggah</span>
          </label>
          
          <div className="mt-2 flex flex-col gap-4">
            {previews.length < 5 && (
              <label className="w-full border-2 border-dashed border-slate-300 hover:border-blue-500 bg-slate-50 hover:bg-blue-50 rounded-2xl flex flex-col items-center justify-center p-8 cursor-pointer transition-all">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                  <FaUpload className="text-xl text-blue-500" />
                </div>
                <p className="font-semibold text-slate-700">Klik untuk memilih gambar</p>
                <p className="text-sm text-slate-500 mt-1">atau seret dan lepas file ke sini</p>
                <input 
                  type="file" 
                  accept="image/jpeg,image/png,image/jpg" 
                  onChange={handleImageChange} 
                  className="hidden" 
                  multiple 
                />
              </label>
            )}
            
            {previews.length > 0 && (
              <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mt-4">
                {previews.map((preview, index) => (
                  <div key={index} className="relative group rounded-xl overflow-hidden shadow-sm border border-slate-200 aspect-[4/3] animate-zoom-in" style={{ animationDelay: `${index * 50}ms` }}>
                    <img 
                      src={preview.url} 
                      alt={`Preview ${index + 1}`} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" 
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                      <button 
                        type="button" 
                        onClick={() => removeImage(index)}
                        className="w-10 h-10 bg-red-500 text-white rounded-full flex items-center justify-center hover:bg-red-600 hover:scale-110 transition-all shadow-lg"
                      >
                        <FaTimes />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
        
        <div className="pt-6 border-t border-slate-100">
          <button 
            type="submit" 
            disabled={loading} 
            className="btn-primary w-full md:w-auto min-w-[200px] flex items-center justify-center gap-2 !py-4 text-lg ml-auto"
          >
            {loading ? (
              <>
                <div className="w-6 h-6 border-4 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Menyimpan...</span>
              </>
            ) : (
              <>
                <FaSave />
                <span>{isEdit ? 'Update Data Mobil' : 'Simpan Mobil Baru'}</span>
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
};

export default CarForm;