import React, { useState, useEffect } from 'react';
import { useNavigate, Routes, Route, Link, useLocation } from 'react-router-dom';
import { LogOut, LayoutDashboard, Scissors, Receipt, CreditCard, TrendingUp, FileText } from 'lucide-react';
import ManageServices from './ManageServices.jsx';
import ViewBookings from './ViewBookings.jsx';
import ManageProducts from './ManageProducts.jsx';
import ManageCourses from './ManageCourses';
import ManageStock from '../ManageStock';
import ManageStaff from '../ManageStaff';
import Attendance from '../Attendance';
import PaymentVerification from './PaymentVerification';
import Revenue from './Revenue';
import Billing from './Billing';


const AdminDashboard = () => {
  const navigate = useNavigate();
  const location = useLocation();
  let user = null;
try {
  user = JSON.parse(localStorage.getItem("user"));
} catch {
  user = null;
}

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin-login');
    }
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    navigate('/admin-login');
  };

const navItems = user?.role === "owner"
  ? [
      { name: 'Staff', path: '/admin/staff', icon: LayoutDashboard },
      { name: 'Attendance', path: '/admin/attendance', icon: LayoutDashboard },
      { name: 'Revenue', path: '/admin/revenue', icon: TrendingUp },
    ]
  : [
      { name: 'Services', path: '/admin/services', icon: Scissors },
      { name: 'Bookings', path: '/admin/bookings', icon: Receipt },
      { name: 'Payments', path: '/admin/payments', icon: CreditCard },
      { name: 'Products', path: '/admin/products', icon: LayoutDashboard },
      { name: 'Courses', path: '/admin/courses', icon: LayoutDashboard },
      { name: 'Stock', path: '/admin/stock', icon: LayoutDashboard },
      { name: 'Billing', path: '/admin/billing', icon: FileText },
    ];

  return (
    <div className="flex h-screen overflow-hidden" style={{ background: '#f5f5f5' }}>
      {/* Sidebar */}
      <div className="w-64 flex flex-col hidden md:flex" style={{ background: '#000', borderRight: '1px solid #222' }}>
        <div className="h-16 flex items-center px-6" style={{ borderBottom: '2px solid #fff' }}>
          <h1 className="text-xl font-bold tracking-widest uppercase" style={{ color: '#fff', fontFamily: 'Cinzel, serif', letterSpacing: '0.12em' }}>Admin Panel</h1>
        </div>

        <nav className="flex-1 px-4 py-6 space-y-2">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname.includes(item.path);
            return (
              <Link
                key={item.name}
                to={item.path}
                style={isActive ? {
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem', borderRadius: '6px',
                  background: '#fff', color: '#000', fontWeight: '700',
                  border: '2px solid #fff', textDecoration: 'none',
                  boxShadow: '0 0 12px rgba(255,255,255,0.25)',
                } : {
                  display: 'flex', alignItems: 'center', gap: '0.75rem',
                  padding: '0.75rem 1rem', borderRadius: '6px',
                  color: '#ccc', textDecoration: 'none', border: '1px solid transparent',
                  transition: 'all 0.2s ease',
                }}
                onMouseEnter={e => { if (!isActive) { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#555'; e.currentTarget.style.background = '#111'; } }}
                onMouseLeave={e => { if (!isActive) { e.currentTarget.style.color = '#ccc'; e.currentTarget.style.borderColor = 'transparent'; e.currentTarget.style.background = 'transparent'; } }}
              >
                <Icon size={20} />
                {item.name}
              </Link>
            );
          })}
        </nav>

        <div className="p-4" style={{ borderTop: '1px solid #333' }}>
          <button
            onClick={handleLogout}
            style={{
              display: 'flex', alignItems: 'center', gap: '0.75rem',
              padding: '0.75rem 1rem', width: '100%', borderRadius: '6px',
              color: '#999', background: 'transparent', border: '1px solid #444',
              cursor: 'pointer', transition: 'all 0.2s ease',
            }}
            onMouseEnter={e => { e.currentTarget.style.color = '#fff'; e.currentTarget.style.borderColor = '#fff'; e.currentTarget.style.background = '#1a1a1a'; }}
            onMouseLeave={e => { e.currentTarget.style.color = '#999'; e.currentTarget.style.borderColor = '#444'; e.currentTarget.style.background = 'transparent'; }}
          >
            <LogOut size={20} />
            Logout
          </button>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Mobile Header */}
        <header className="h-16 flex items-center justify-between px-4 md:hidden" style={{ background: '#000', borderBottom: '2px solid #fff' }}>
          <h1 className="text-xl font-bold tracking-widest uppercase" style={{ color: '#fff', fontFamily: 'Cinzel, serif' }}>Admin Panel</h1>
          <button onClick={handleLogout} style={{ color: '#fff' }}>
            <LogOut size={24} />
          </button>
        </header>

        {/* Scrollable Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8" style={{ background: '#f5f5f5', color: '#111' }}>
          <Routes>
            <Route path="/" element={<div className="p-8 text-center" style={{ color: '#555', fontFamily: 'Cinzel, serif', letterSpacing: '0.05em' }}>Select an option from the menu.</div>} />
            <Route path="services" element={<ManageServices />} />
            <Route path="bookings" element={<ViewBookings />} />
            <Route path="payments" element={<PaymentVerification />} />
            <Route path="products" element={<ManageProducts />} />
            <Route path="courses" element={<ManageCourses />} />
            <Route path="stock" element={<ManageStock />} />
            <Route path="staff" element={<ManageStaff />} />
            <Route path="attendance" element={<Attendance />} />
            <Route path="revenue" element={<Revenue />} />
            <Route path="billing" element={<Billing />} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
