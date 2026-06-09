import React from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { HiMenuAlt3, HiX } from 'react-icons/hi';
import { useState } from 'react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      <div className="glass border-b border-slate-100/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform duration-300">
                <span className="font-outfit font-bold text-xl">B</span>
              </div>
              <span className="font-outfit font-bold text-2xl tracking-tighter text-slate-900 group-hover:text-blue-600 transition-colors">
                Bimbim<span className="text-blue-600 group-hover:text-slate-900">Id</span>
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              <NavLink to="/" className={({ isActive }) => `font-medium hover:text-blue-600 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>Beranda</NavLink>
              <NavLink to="/cars" className={({ isActive }) => `font-medium hover:text-blue-600 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>Katalog Mobil</NavLink>
              <NavLink to="/about" className={({ isActive }) => `font-medium hover:text-blue-600 transition-colors ${isActive ? 'text-blue-600' : 'text-slate-600'}`}>Tentang Kami</NavLink>
            </div>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-4">
              {user ? (
                <div className="flex items-center gap-4">
                  <Link to="/profile" className="flex items-center gap-2 group">
                    <img 
                      src={user.avatar ? `http://localhost:5000/uploads/avatars/${user.avatar}` : 'https://via.placeholder.com/40'} 
                      alt={user.name} 
                      className="w-10 h-10 rounded-full border-2 border-transparent group-hover:border-blue-600 transition-all object-cover"
                    />
                    <span className="font-medium text-slate-700 group-hover:text-blue-600">{user.name}</span>
                  </Link>
                  <button onClick={handleLogout} className="btn-secondary !py-2 !px-4">Keluar</button>
                  {user.role?.name === 'Admin' && (
                    <Link to="/admin" className="btn-primary !py-2 !px-4">Dashboard Admin</Link>
                  )}
                </div>
              ) : (
                <>
                  <Link to="/login" className="font-medium text-slate-600 hover:text-blue-600 transition-colors">Masuk</Link>
                  <Link to="/register" className="btn-primary !py-2.5 !px-6">Daftar</Link>
                </>
              )}
            </div>

            {/* Mobile Toggle */}
            <div className="md:hidden">
              <button onClick={() => setIsOpen(!isOpen)} className="p-2 text-slate-600 hover:text-blue-600">
                {isOpen ? <HiX size={28} /> : <HiMenuAlt3 size={28} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden glass border-t border-slate-100/50 p-4 animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex flex-col gap-4">
              <Link to="/" onClick={() => setIsOpen(false)} className="font-medium text-slate-600">Beranda</Link>
              <Link to="/cars" onClick={() => setIsOpen(false)} className="font-medium text-slate-600">Katalog Mobil</Link>
              <Link to="/about" onClick={() => setIsOpen(false)} className="font-medium text-slate-600">Tentang Kami</Link>
              <hr className="border-slate-100" />
              {user ? (
                <>
                  <Link to="/profile" onClick={() => setIsOpen(false)} className="font-medium text-slate-600">Profil</Link>
                  {user.role?.name === 'Admin' && <Link to="/admin" onClick={() => setIsOpen(false)} className="font-medium text-slate-600">Admin Dashboard</Link>}
                  <button onClick={handleLogout} className="btn-secondary w-full">Keluar</button>
                </>
              ) : (
                <>
                  <Link to="/login" onClick={() => setIsOpen(false)} className="btn-secondary w-full text-center">Masuk</Link>
                  <Link to="/register" onClick={() => setIsOpen(false)} className="btn-primary w-full text-center">Daftar</Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
