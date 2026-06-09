import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaCar, FaUser, FaSignOutAlt, FaBars } from 'react-icons/fa';

const UserNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => { logout(); navigate('/login'); };

  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="md:hidden mr-4 text-gray-600"><FaBars size={24} /></button>
            <Link to="/" className="flex items-center space-x-2">
              <FaCar className="text-primary-600 text-2xl" />
              <span className="text-xl font-bold text-gray-800">RentalMobil</span>
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/cars" className="text-gray-600 hover:text-primary-600">Cari Mobil</Link>
            <Link to="/profile" className="flex items-center space-x-2 text-gray-600 hover:text-primary-600">
              <FaUser /><span>{user?.name}</span>
            </Link>
            <button onClick={handleLogout} className="flex items-center space-x-2 text-red-600 hover:text-red-700">
              <FaSignOutAlt /><span className="hidden md:inline">Logout</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default UserNavbar;