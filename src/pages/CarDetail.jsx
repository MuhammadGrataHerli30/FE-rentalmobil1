import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { FaCar, FaUsers, FaCog, FaGasPump } from 'react-icons/fa';
import api from '../utils/axios';
import { useAuth } from '../context/AuthContext';
import { formatCurrency } from '../utils/formatDate';

const CarDetail = () => {
  const { id } = useParams();
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedImage, setSelectedImage] = useState(0);

  useEffect(() => { fetchCarDetail(); }, [id]);

  const fetchCarDetail = async () => {
    try { const response = await api.get(`/cars/${id}`); setCar(response.data.data); }
    catch (error) { console.error('Error fetching car detail:', error); }
    finally { setLoading(false); }
  };

  const handleBooking = () => {
    if (!isAuthenticated) { navigate('/login'); return; }
    navigate(`/booking/${car.id}`);
  };

  if (loading) return <div className="flex justify-center items-center h-64"><div className="spinner"></div></div>;
  if (!car) return <div className="text-center py-12">Mobil tidak ditemukan</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link to="/cars" className="text-primary-600 hover:text-primary-700 mb-4 inline-block">← Kembali ke daftar mobil</Link>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-white rounded-xl shadow-lg overflow-hidden">
            <div className="relative h-96 bg-gray-200">
              {car.images?.[selectedImage] ? (
                <img src={`http://localhost:5000/uploads/cars/${car.images[selectedImage].image_path}`} alt={car.model} className="w-full h-full object-cover" />
              ) : (<div className="flex items-center justify-center h-full"><FaCar className="text-8xl text-gray-400" /></div>)}
            </div>
            {car.images && car.images.length > 1 && (
              <div className="flex gap-2 p-4 overflow-x-auto">
                {car.images.map((image, index) => (
                  <button key={image.id} onClick={() => setSelectedImage(index)} className={`w-24 h-24 rounded-lg overflow-hidden border-2 transition ${selectedImage === index ? 'border-primary-600' : 'border-gray-200'}`}>
                    <img src={`http://localhost:5000/uploads/cars/${image.image_path}`} alt={`${car.model} ${index + 1}`} className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            )}
          </div>
          <div className="bg-white rounded-xl shadow-lg p-6 mt-6">
            <h2 className="text-2xl font-bold mb-4">Deskripsi</h2>
            <p className="text-gray-600 leading-relaxed">{car.description || 'Tidak ada deskripsi'}</p>
          </div>
        </div>
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-lg p-6 sticky top-24">
            <h1 className="text-2xl font-bold mb-2">{car.brand} {car.model}</h1>
            <p className="text-gray-500 mb-4">{car.year} • {car.plate_number}</p>
            <div className="text-3xl font-bold text-primary-600 mb-6">{formatCurrency(car.price_per_day)}<span className="text-sm text-gray-500 font-normal">/hari</span></div>
            <div className="space-y-4 mb-6">
              <div className="flex items-center justify-between py-2 border-b"><span className="text-gray-600"><FaUsers className="inline mr-2" />Kapasitas</span><span className="font-semibold">{car.capacity} Orang</span></div>
              <div className="flex items-center justify-between py-2 border-b"><span className="text-gray-600"><FaCog className="inline mr-2" />Transmisi</span><span className="font-semibold">{car.transmission}</span></div>
              <div className="flex items-center justify-between py-2 border-b"><span className="text-gray-600"><FaGasPump className="inline mr-2" />BBM</span><span className="font-semibold">{car.fuel_type}</span></div>
              <div className="flex items-center justify-between py-2 border-b"><span className="text-gray-600">Warna</span><span className="font-semibold">{car.color}</span></div>
            </div>
            <button onClick={handleBooking} disabled={car.status !== 'Available'} className={`w-full py-3 rounded-lg font-semibold text-lg transition ${car.status === 'Available' ? 'btn-primary' : 'bg-gray-300 text-gray-500 cursor-not-allowed'}`}>
              {car.status === 'Available' ? 'Booking Sekarang' : 'Tidak Tersedia'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CarDetail;