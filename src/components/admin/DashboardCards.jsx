import React from 'react';
import { FaCar, FaUsers, FaCalendarCheck, FaMoneyBillWave } from 'react-icons/fa';

const DashboardCards = ({ stats }) => {
  const cards = [
    { title: 'Total Mobil', value: stats?.totalCars || 0, icon: FaCar, color: 'bg-blue-500', bgColor: 'bg-blue-50' },
    { title: 'Total Users', value: stats?.totalUsers || 0, icon: FaUsers, color: 'bg-green-500', bgColor: 'bg-green-50' },
    { title: 'Total Booking', value: stats?.totalBookings || 0, icon: FaCalendarCheck, color: 'bg-purple-500', bgColor: 'bg-purple-50' },
    { title: 'Pendapatan', value: `Rp ${(stats?.totalRevenue || 0).toLocaleString('id-ID')}`, icon: FaMoneyBillWave, color: 'bg-yellow-500', bgColor: 'bg-yellow-50' }
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      {cards.map((card, index) => (
        <div key={index} className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-600 mb-1">{card.title}</p>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
            </div>
            <div className={`${card.bgColor} p-4 rounded-full`}>
              <card.icon className={`text-2xl ${card.color.replace('bg-', 'text-')}`} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default DashboardCards;