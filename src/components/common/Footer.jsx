import React from 'react';
import { Link } from 'react-router-dom';
import { FaCar, FaPhone, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <span className="text-xl font-bold">RentalMobil</span>
            </div>
            <p className="text-gray-400">Solusi terpercaya untuk rental mobil berkualitas dengan harga terjangkau.</p>
            <div className="flex space-x-4 mt-4">
              <FaFacebook className="text-gray-400 hover:text-primary-400 cursor-pointer text-xl" />
              <FaInstagram className="text-gray-400 hover:text-primary-400 cursor-pointer text-xl" />
              <FaTwitter className="text-gray-400 hover:text-primary-400 cursor-pointer text-xl" />
            </div>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Menu Cepat</h3>
            <ul className="space-y-2">
              <li><Link to="/cars" className="text-gray-400 hover:text-white transition">Daftar Mobil</Link></li>
              <li><Link to="/login" className="text-gray-400 hover:text-white transition">Login</Link></li>
              <li><Link to="/register" className="text-gray-400 hover:text-white transition">Register</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Layanan</h3>
            <ul className="space-y-2">
              <li className="text-gray-400">Sewa Harian</li>
              <li className="text-gray-400">Sewa Mingguan</li>
              <li className="text-gray-400">Sewa Bulanan</li>
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold mb-4">Kontak Kami</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3 text-gray-400">
                <FaPhone className="text-primary-400" /><span>+62 858-8020-3189</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <FaEnvelope className="text-primary-400" /><span>muhammadgrata30@gmail.com</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <FaMapMarkerAlt className="text-primary-400" /><span>Jl. Raya Cisarua Puncak 16750 Kabupaten Bogor</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">&copy; 2024 RentalMobil. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;