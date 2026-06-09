import React from 'react';
import { Link } from 'react-router-dom';
import { HiUserGroup, HiChip, HiLightningBolt } from 'react-icons/hi';

const CarCard = ({ car }) => {
  const primaryImage = car.images?.find(img => img.is_primary) || car.images?.[0];
  const imageUrl = primaryImage 
    ? `http://localhost:5000/uploads/cars/${primaryImage.image_path}`
    : 'https://via.placeholder.com/400x300?text=No+Image';

  const formatPrice = (price) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(price);
  };

  return (
    <div className="card-premium group">
      <div className="relative aspect-[16/10] overflow-hidden">
        <img 
          src={imageUrl} 
          alt={`${car.brand} ${car.model}`}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 right-4">
          <span className={`badge-premium ${
            car.status === 'Available' ? 'bg-green-100 text-green-600' : 'bg-red-100 text-red-600'
          }`}>
            {car.status === 'Available' ? 'Tersedia' : 'Disewa'}
          </span>
        </div>
        <div className="absolute bottom-4 left-4">
          <span className="badge-premium bg-blue-600 text-white border-none shadow-lg">
            {car.category?.name}
          </span>
        </div>
      </div>
      
      <div className="p-6">
        <div className="flex justify-between items-start mb-4">
          <div>
            <h3 className="text-xl font-outfit font-bold text-slate-900 leading-tight">
              {car.brand} {car.model}
            </h3>
            <p className="text-sm text-slate-500 uppercase tracking-widest mt-1">{car.year}</p>
          </div>
          <div className="text-right">
            <p className="text-xs text-slate-400 uppercase font-bold">Mulai dari</p>
            <p className="text-lg font-outfit font-bold text-blue-600">{formatPrice(car.price_per_day)}<span className="text-xs text-slate-400 font-normal">/hari</span></p>
          </div>
        </div>
        
        <div className="grid grid-cols-3 gap-4 mb-6 border-y border-slate-50 py-4">
          <div className="flex flex-col items-center gap-1">
            <HiUserGroup className="text-slate-400" size={20} />
            <span className="text-xs font-medium text-slate-600">{car.capacity} Kursi</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HiChip className="text-slate-400" size={20} />
            <span className="text-xs font-medium text-slate-600">{car.transmission}</span>
          </div>
          <div className="flex flex-col items-center gap-1">
            <HiLightningBolt className="text-slate-400" size={20} />
            <span className="text-xs font-medium text-slate-600">{car.fuel_type}</span>
          </div>
        </div>
        
        <Link 
          to={`/cars/${car.id}`} 
          className="w-full btn-secondary flex items-center justify-center gap-2 group-hover:bg-blue-600 group-hover:text-white group-hover:border-blue-600 transition-all duration-300"
        >
          Lihat Detail
        </Link>
      </div>
    </div>
  );
};

export default CarCard;
