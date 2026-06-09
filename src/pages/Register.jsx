import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaCar, FaUser, FaEnvelope, FaLock, FaPhone, FaMapMarkerAlt, FaIdCard, FaAddressCard } from 'react-icons/fa';
import Alert from '../components/common/Alert';

const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '', phone: '', address: '', nik: '', driver_license_number: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { register } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return; }
    setLoading(true);
    const result = await register({ 
      name: formData.name, 
      email: formData.email, 
      password: formData.password, 
      phone: formData.phone, 
      address: formData.address,
      nik: formData.nik,
      driver_license_number: formData.driver_license_number
    });
    if (result.success) { navigate('/dashboard'); } else { setError(result.message); }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full">
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center space-x-2">
            <FaCar className="text-primary-600 text-3xl" /><span className="text-2xl font-bold text-gray-900">RentalMobil</span>
          </Link>
          <h2 className="mt-6 text-3xl font-extrabold text-gray-900">Create Account</h2>
          <p className="mt-2 text-sm text-gray-600">Register to start booking cars</p>
        </div>
        <div className="bg-white rounded-xl shadow-lg p-8">
          {error && <Alert type="error" message={error} onClose={() => setError('')} />}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div><label className="input-label"><FaUser className="inline mr-2" />Full Name</label><input type="text" name="name" value={formData.name} onChange={handleChange} className="input-field" placeholder="naufalsyachreza" required /></div>
            <div><label className="input-label"><FaEnvelope className="inline mr-2" />Email</label><input type="email" name="email" value={formData.email} onChange={handleChange} className="input-field" placeholder="asep@example.com" required /></div>
            <div><label className="input-label"><FaPhone className="inline mr-2" />Phone</label><input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="input-field" placeholder="+62 812-3456-7890" /></div>
            <div><label className="input-label"><FaMapMarkerAlt className="inline mr-2" />Address</label><textarea name="address" value={formData.address} onChange={handleChange} className="input-field" placeholder="Your address" rows="2"></textarea></div>
            <div><label className="input-label"><FaIdCard className="inline mr-2" />NIK (KTP)</label><input type="text" name="nik" value={formData.nik} onChange={handleChange} className="input-field" placeholder="16-digit NIK" maxLength="16" /></div>
            <div><label className="input-label"><FaAddressCard className="inline mr-2" />Driver's License Number (SIM)</label><input type="text" name="driver_license_number" value={formData.driver_license_number} onChange={handleChange} className="input-field" placeholder="SIM Number" /></div>
            <div><label className="input-label"><FaLock className="inline mr-2" />Password</label><input type="password" name="password" value={formData.password} onChange={handleChange} className="input-field" placeholder="Min. 6 characters" required minLength="6" /></div>
            <div><label className="input-label"><FaLock className="inline mr-2" />Confirm Password</label><input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={handleChange} className="input-field" placeholder="Confirm your password" required /></div>
            <button type="submit" disabled={loading} className="btn-primary w-full flex justify-center items-center mt-6">
              {loading ? <div className="spinner h-5 w-5"></div> : 'Create Account'}
            </button>
          </form>
          <p className="mt-6 text-center text-sm text-gray-600">Already have an account? <Link to="/login" className="text-primary-600 hover:text-primary-500 font-semibold">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;