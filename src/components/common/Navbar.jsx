import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaCar, FaBars, FaTimes, FaUser } from 'react-icons/fa';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <FaCar className="text-primary-600 text-2xl" />
              <span className="text-xl font-bold text-gray-800">RentalMobil</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            <Link to="/cars" className="text-gray-600 hover:text-primary-600 transition">Daftar Mobil</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="text-gray-600 hover:text-primary-600 transition">Dashboard</Link>
                <Link to="/my-bookings" className="text-gray-600 hover:text-primary-600 transition">Booking Saya</Link>
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-primary-600 transition">
                    <FaUser /><span>{user?.name}</span>
                  </button>
                  <div className="absolute right-0 w-48 bg-white rounded-lg shadow-lg py-2 hidden group-hover:block">
                    <Link to="/profile" className="block px-4 py-2 text-gray-700 hover:bg-gray-100">Profile</Link>
                    <button onClick={handleLogout} className="block w-full text-left px-4 py-2 text-gray-700 hover:bg-gray-100">Logout</button>
                  </div>
                </div>
              </>
            ) : (
              <>
                <Link to="/login" className="text-gray-600 hover:text-primary-600 transition">Login</Link>
                <Link to="/register" className="btn-primary">Register</Link>
              </>
            )}
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 hover:text-primary-600">
              {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            <Link to="/cars" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Daftar Mobil</Link>
            {isAuthenticated ? (
              <>
                <Link to="/dashboard" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Dashboard</Link>
                <Link to="/my-bookings" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Booking Saya</Link>
                <Link to="/profile" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Profile</Link>
                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-gray-600 hover:text-primary-600">Logout</button>
              </>
            ) : (
              <>
                <Link to="/login" className="block px-3 py-2 text-gray-600 hover:text-primary-600">Login</Link>
                <Link to="/register" className="block px-3 py-2 btn-primary text-center">Register</Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;