import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import DearCanaryLogo from './DearCanaryLogo';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navLinks = [
    { name: 'Dashboard', path: '/' },
    { name: 'About PPD 🌸', path: '/about-ppd' },
    { name: 'Assessment', path: '/assessment' },
    { name: 'To-Do', path: '/todos' },
    { name: 'Doctors', path: '/doctors' },
    { name: 'Appointments', path: '/appointments' },
    { name: 'Reports', path: '/reports' },
    { name: 'Community', path: '/community' },
  ];

  return (
    <nav className="bg-white/95 backdrop-blur-md shadow-xs border-b border-pink-100/80 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center space-x-3">
            <Link to="/" className="flex items-center space-x-2">
              <DearCanaryLogo
                className="h-10 sm:h-12 w-auto object-contain cursor-pointer"
              />
            </Link>
          </div>

          {user && (
            <div className="hidden md:flex items-center space-x-1 lg:space-x-3">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.path;
                return (
                  <Link
                    key={link.name}
                    to={link.path}
                    className={`px-3 py-2 rounded-xl text-sm font-semibold transition-all ${isActive
                        ? 'bg-pink-100 text-pink-700 shadow-sm'
                        : 'text-gray-600 hover:text-pink-600 hover:bg-pink-50'
                      }`}
                  >
                    {link.name}
                  </Link>
                );
              })}
            </div>
          )}

          <div className="flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-3">
                <span className="text-sm font-semibold text-gray-700 hidden sm:inline">
                  Hello, {user.name} 💕
                </span>
                <button
                  onClick={handleLogout}
                  className="px-4 py-1.5 text-sm font-medium text-pink-700 bg-pink-100 hover:bg-pink-200 rounded-full transition-colors shadow-sm"
                >
                  Log out
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-2">
                <Link
                  to="/login"
                  className="px-4 py-2 text-sm font-semibold text-pink-600 hover:text-pink-700 transition"
                >
                  Log In
                </Link>
                <Link
                  to="/signup"
                  className="px-4 py-2 text-sm font-semibold text-white bg-pink-500 hover:bg-pink-600 rounded-full shadow-md transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
