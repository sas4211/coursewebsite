
import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar: React.FC = () => {
  const navigate = useNavigate();
  const isLoggedIn = localStorage.getItem('user') !== null;

  const handleLogout = () => {
    localStorage.removeItem('user');
    navigate('/');
    window.location.reload();
  };

  return (
    <nav className="fixed top-0 left-0 w-full h-[72px] z-50 bg-[#050508]/80 backdrop-blur-xl border-b border-[#D4AF37]/10">
      <div className="max-w-[1200px] mx-auto h-full px-6 flex items-center justify-between">
        <Link to="/" className="text-xl font-bold flex items-center group">
          <span className="text-[#D4AF37]">AI</span>
          <span className="text-white font-normal group-hover:text-white/80 transition-colors">with Surya</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          <Link to="/" className="text-white/80 hover:text-[#D4AF37] text-sm transition-colors">Courses</Link>
          <Link to="/about" className="text-white/80 hover:text-[#D4AF37] text-sm transition-colors">About</Link>
          <Link to="/" className="text-white/80 hover:text-[#D4AF37] text-sm transition-colors">Testimonials</Link>
          {isLoggedIn ? (
            <Link to="/dashboard" className="text-[#D4AF37] font-semibold text-sm transition-colors">Dashboard</Link>
          ) : (
            <Link to="/login" className="text-white/80 hover:text-[#D4AF37] text-sm transition-colors">Login</Link>
          )}
        </div>

        <div className="flex items-center gap-4">
          {isLoggedIn ? (
            <button 
              onClick={handleLogout}
              className="text-white/40 hover:text-white text-xs uppercase tracking-widest font-medium transition-colors"
            >
              Logout
            </button>
          ) : (
            <button 
              onClick={() => navigate('/register')}
              className="bg-[#D4AF37] text-[#050508] px-6 py-2 rounded-lg text-sm font-semibold hover:brightness-110 hover:shadow-[0_0_20px_rgba(212,175,55,0.3)] transition-all"
            >
              Get Started
            </button>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
