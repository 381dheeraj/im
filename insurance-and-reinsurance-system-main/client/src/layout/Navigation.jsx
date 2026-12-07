import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { FiUsers, FiClipboard, FiFileText, FiBriefcase, FiRepeat, FiLogOut } from 'react-icons/fi';

const Navigation = () => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const isActive = (path) => location.pathname.startsWith(path);


  let menuItems = [];
  if (user?.role === 'ADMIN') {
    menuItems.push({ label: 'Users List', path: '/admin', icon: <FiUsers className="inline-block mr-2" /> });
    menuItems.push({ label: 'Audit Logs', path: '/admin/audit-logs', icon: <FiFileText className="inline-block mr-2" /> });
    menuItems.push({ label: 'Policies', path: '/policy', icon: <FiClipboard className="inline-block mr-2" /> });
    menuItems.push({ label: 'Claims', path: '/claims', icon: <FiBriefcase className="inline-block mr-2" /> });
    menuItems.push({ label: 'Reinsurance', path: '/reinsurance', icon: <FiRepeat className="inline-block mr-2" /> });
  } else if (user?.role === 'UNDERWRITER') {
    menuItems.push({ label: 'Policies', path: '/policy', icon: <FiClipboard className="inline-block mr-2" /> });
  } else if (user?.role === 'CLAIMS_ADJUSTER') {
    menuItems.push({ label: 'Policies', path: '/policy', icon: <FiClipboard className="inline-block mr-2" /> });
    menuItems.push({ label: 'Claims', path: '/claims', icon: <FiBriefcase className="inline-block mr-2" /> });
  } else if (user?.role === 'REINSURANCE_MANAGER') {
    menuItems.push({ label: 'Policies', path: '/policy', icon: <FiClipboard className="inline-block mr-2" /> });
    menuItems.push({ label: 'Reinsurance', path: '/reinsurance', icon: <FiRepeat className="inline-block mr-2" /> });
  }

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <nav className="bg-slate-950 text-white shadow-xl border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-xl flex items-center justify-center shadow-lg">
              <span className="text-white font-extrabold text-lg">I</span>
            </div>
            <div>
              <span className="text-lg font-bold text-white block">InsureHub</span>
              <span className="text-xs text-slate-400">Insurance & Reinsurance</span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-1">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-slate-800 text-white'
                    : 'text-slate-300 hover:text-white hover:bg-slate-800'
                }`}
              >
                <span className="mr-1">{item.icon}</span>
                {item.label}
              </Link>
            ))}
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            <div className="flex items-center space-x-3">
              <div className="w-9 h-9 bg-slate-700 rounded-full flex items-center justify-center text-white font-semibold">
                {user?.username?.charAt(0)?.toUpperCase()}
              </div>
              <div className="text-sm">
                <div className="font-medium text-white">{user?.username}</div>
                <div className="text-xs text-slate-400">{user?.role?.replace(/_/g, ' ')}</div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm bg-slate-700 hover:bg-slate-600 text-white"
            >
              <FiLogOut />
              Logout
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 rounded-lg hover:bg-slate-100"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden pb-4 space-y-2">
            {menuItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`block px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
                  isActive(item.path)
                    ? 'bg-primary-100 text-primary-700'
                    : 'text-slate-600 hover:text-slate-900 hover:bg-slate-100'
                }`}
                onClick={() => setMobileMenuOpen(false)}
              >
                <span className="mr-2">{item.icon}</span>
                {item.label}
              </Link>
            ))}
            <button
              onClick={handleLogout}
              className="w-full btn btn-secondary text-sm text-left"
            >
              Logout
            </button>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
