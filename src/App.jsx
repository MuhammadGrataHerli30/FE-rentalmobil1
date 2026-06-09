import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import Navbar from './components/layout/Navbar';
import Footer from './components/common/Footer';
import Hero from './components/home/Hero';

// Menggunakan React.lazy untuk code splitting
const Login = React.lazy(() => import('./pages/auth/Login'));
const Register = React.lazy(() => import('./pages/auth/Register'));
const CarCatalog = React.lazy(() => import('./pages/cars/CarCatalog'));
const CarDetail = React.lazy(() => import('./pages/cars/CarDetail'));
const Profile = React.lazy(() => import('./pages/user/Profile'));
const UserDashboard = React.lazy(() => import('./pages/user/UserDashboard'));
const AdminDashboard = React.lazy(() => import('./pages/admin/AdminDashboard'));
const MasterManagement = React.lazy(() => import('./pages/admin/MasterManagement'));
const CarManagement = React.lazy(() => import('./pages/admin/CarManagement'));
const CarForm = React.lazy(() => import('./pages/admin/CarForm'));
const AboutUs = React.lazy(() => import('./pages/AboutUs'));

const PaymentPage = React.lazy(() => import('./pages/user/PaymentPage'));
const ManageBookings = React.lazy(() => import('./pages/admin/ManageBookings'));

// Komponen Pelindung Route (Hanya bisa diakses jika sudah login & role sesuai)
const ProtectedRoute = ({ children, role }) => {
  const { user, loading } = useAuth();
  
  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50">
      <div className="spinner"></div>
    </div>
  );
  
  if (!user) return <Navigate to="/login" />;
  if (role && user.role?.name !== role) return <Navigate to="/" />;
  
  return children;
};

const AppContent = () => {
  return (
    <div className="flex flex-col min-h-screen bg-slate-50">
      <Navbar />
      <main className="flex-grow">
        <React.Suspense fallback={
          <div className="min-h-screen flex items-center justify-center">
            <div className="spinner"></div>
          </div>
        }>
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Hero />} />
            <Route path="/about" element={<AboutUs />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/cars" element={<CarCatalog />} />
            <Route path="/cars/:id" element={<CarDetail />} />
            
            {/* Protected User Routes */}
            <Route path="/payment/:id" element={
              <ProtectedRoute>
                <PaymentPage />
              </ProtectedRoute>
            } />
            <Route path="/dashboard" element={
              <ProtectedRoute>
                <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto"><UserDashboard /></div>
              </ProtectedRoute>
            } />
            <Route path="/profile" element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            } />
            
            {/* Protected Admin Routes */}
            <Route path="/admin" element={
              <ProtectedRoute role="Admin">
                <AdminDashboard />
              </ProtectedRoute>
            } />
            <Route path="/admin/master" element={
              <ProtectedRoute role="Admin">
                <MasterManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/cars" element={
              <ProtectedRoute role="Admin">
                <CarManagement />
              </ProtectedRoute>
            } />
            <Route path="/admin/cars/create" element={
              <ProtectedRoute role="Admin">
                <div className="pt-24 px-4"><CarForm /></div>
              </ProtectedRoute>
            } />
            <Route path="/admin/cars/edit/:id" element={
              <ProtectedRoute role="Admin">
                <div className="pt-24 px-4"><CarForm /></div>
              </ProtectedRoute>
            } />
            <Route path="/admin/bookings" element={
              <ProtectedRoute role="Admin">
                <div className="pt-24 pb-20 px-4 max-w-7xl mx-auto"><ManageBookings /></div>
              </ProtectedRoute>
            } />
          </Routes>
        </React.Suspense>
      </main>
      <Footer />
    </div>
  );
};

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;