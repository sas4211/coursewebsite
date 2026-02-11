
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Placeholder from '../components/Placeholder';

const Register: React.FC = () => {
  const navigate = useNavigate();
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password !== confirmPassword) {
      alert("Passwords do not match");
      return;
    }

    // Simulate account creation
    const userData = { name, email };
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Redirect to dashboard immediately after "registration"
    navigate('/dashboard');
    // Force a small delay or reload if necessary for state sync, though navigate should suffice
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#050508]">
      {/* LEFT COLUMN */}
      <div className="md:w-1/2 bg-gradient-to-br from-[#0a0a12] to-[#050508] flex flex-col items-center justify-center p-12 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10 pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '24px 24px' }}></div>
        <Placeholder label="Portrait Photo" width="350px" height="450px" className="relative z-10 shadow-[0_0_80px_rgba(212,175,55,0.15)]" />
        <div className="mt-8 text-center relative z-10">
          <div className="text-2xl font-bold mb-2">
            <span className="text-[#D4AF37]">AI</span>
            <span className="text-white font-normal">with Surya</span>
          </div>
          <p className="text-white/50 text-sm">Enterprise AI Training</p>
        </div>
      </div>

      {/* RIGHT COLUMN */}
      <div className="md:w-1/2 flex items-center justify-center p-6 md:p-12">
        <div className="w-full max-w-[400px]">
          <h2 className="text-white text-[2rem] font-bold mb-2">Create Account</h2>
          <p className="text-white/60 mb-8">Start your enterprise AI journey today</p>
          
          <form onSubmit={handleRegister} className="space-y-4">
             <div>
              <label className="block text-white/80 text-sm font-medium mb-1">Full Name</label>
              <input 
                type="text" 
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm font-medium mb-1">Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="john@example.com"
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm font-medium mb-1">Password</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                required
              />
            </div>
            <div>
              <label className="block text-white/80 text-sm font-medium mb-1">Confirm Password</label>
              <input 
                type="password" 
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] transition-all"
                required
              />
            </div>

            <div className="flex items-start gap-2 py-2">
              <input type="checkbox" className="mt-1 accent-[#D4AF37]" id="terms" required />
              <label htmlFor="terms" className="text-white/60 text-xs">
                I agree to the <span className="text-[#D4AF37]">Terms of Service</span> and <span className="text-[#D4AF37]">Privacy Policy</span>
              </label>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#D4AF37] text-[#050508] font-bold py-3 rounded-lg hover:shadow-[0_0_30px_rgba(212,175,55,0.4)] transition-all"
            >
              Create Account
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-[1px] bg-white/10"></div>
            <span className="text-white/40 text-xs uppercase">or</span>
            <div className="flex-1 h-[1px] bg-white/10"></div>
          </div>

          <button className="w-full bg-transparent border border-white/20 text-white py-3 rounded-lg hover:bg-white/5 transition-all mb-6">
            Continue with Google
          </button>

          <p className="text-center text-white/60 text-sm">
            Already have an account? <Link to="/login" className="text-[#D4AF37] hover:underline">Sign In</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
