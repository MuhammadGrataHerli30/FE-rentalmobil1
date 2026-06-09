import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FaHome, FaCar, FaHistory, FaUser, FaCalendarAlt } from 'react-icons/fa';

const UserSidebar = () => {
  const location = useLocation();

  const menuItems = [
    { path: '/dashboard', icon: FaHome, label: 'Dashboard' },
    { path: '/cars', icon: FaCar, label: 'Cari Mobil' },
    { path: '/my-bookings', icon: FaCalendarAlt, label: 'Booking Saya' },
    { path: '/profile', icon: FaUser, label: 'Profile' },
  ];

  return (
    <div className="hidden md:block w-64 bg-white shadow-lg min-h-screen fixed left-0 top-16">
      <nav className="mt-4">
        {menuItems.map((item) => (
          <Link key={item.path} to={item.path}
            className={`flex items-center px-6 py-3 mx-2 rounded-lg mb-1 transition ${
              location.pathname === item.path ? 'bg-primary-50 text-primary-600 font-medium' : 'text-gray-600 hover:bg-gray-50 hover:text-primary-600'
            }`}
          >
            <item.icon className="mr-3" />{item.label}
          </Link>
        ))}
      </nav>
    </div>
  );
};

export default UserSidebar;