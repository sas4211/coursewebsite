
import React from 'react';
import { Link } from 'react-router-dom';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#050505] border-t border-white/10 py-12 mt-auto">
      <div className="max-w-[1200px] mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
        {/* LEFT */}
        <div>
          <Link to="/" className="text-xl font-bold flex items-center">
            <span className="text-[#D4AF37]">AI</span>
            <span className="text-white font-normal">with Surya</span>
          </Link>
        </div>

        {/* CENTER */}
        <div className="flex flex-wrap justify-center gap-6">
          <Link to="/" className="text-white/60 hover:text-white text-sm">Courses</Link>
          <Link to="/about" className="text-white/60 hover:text-white text-sm">About</Link>
          <a href="https://youtube.com" className="text-white/60 hover:text-white text-sm">YouTube</a>
          <Link to="/contact" className="text-white/60 hover:text-white text-sm">Contact</Link>
          <Link to="/" className="text-white/60 hover:text-white text-sm">Privacy</Link>
          <Link to="/" className="text-white/60 hover:text-white text-sm">Terms</Link>
        </div>

        {/* RIGHT */}
        <div className="text-right">
          <p className="text-white/40 text-sm">© 2025 AI with Surya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
