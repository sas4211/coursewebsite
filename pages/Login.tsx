
import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import Placeholder from '../components/Placeholder';

const Login: React.FC = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email === 'admin@surya.ai' && password === 'password') {
      localStorage.setItem('user', JSON.stringify({ name: 'Surya Admin', email }));
      navigate('/dashboard');
    } else {
      alert('Credential Hint: admin@surya.ai / password');
    }
  };

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-[#050508] overflow-hidden">
      {/* LEFT COLUMN: VISUAL */}
      <div className="md:w-1/2 bg-gradient-to-br from-[#0a0a12] to-[#050508] flex flex-col items-center justify-center p-12 relative">
        <div className="absolute inset-0 opacity-5 pointer-events-none" style={{ backgroundImage: 'radial-gradient(white 1px, transparent 1px)', backgroundSize: '32px 32px' }}></div>
        <Placeholder label="PORTRAIT ART" width="380px" height="520px" className="relative z-10 shadow-[0_0_100px_rgba(212,175,55,0.15)] border-[#D4AF37]/40" />
        <div className="mt-12 text-center relative z-10">
          <div className="text-3xl font-bold mb-2">
            <span className="text-[#D4AF37]">AI</span>
            <span className="text-white font-normal">with Surya</span>
          </div>
          <p className="text-[#D4AF37] text-xs font-bold tracking-[0.4em] uppercase opacity-60">Elite Training Program</p>
        </div>
      </div>

      {/* RIGHT COLUMN: FORM */}
      <div className="md:w-1/2 flex items-center justify-center p-8 md:p-20 relative">
        <div className="w-full max-w-[420px]">
          <Link to="/" className="inline-block text-white/40 hover:text-[#D4AF37] text-sm mb-12 transition-colors">← Return Home</Link>
          <h2 className="text-white text-4xl font-bold mb-3">Welcome Back</h2>
          <p className="text-white/50 text-lg mb-12">Sign in to access your enterprise curriculum.</p>
          
          <form onSubmit={handleLogin} className="space-y-6">
            <div>
              <label className="block text-white/70 text-xs font-bold uppercase tracking-wider mb-3">Professional Email</label>
              <input 
                type="email" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@surya.ai"
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all placeholder:text-white/10"
                required
              />
            </div>
            <div>
              <label className="block text-white/70 text-xs font-bold uppercase tracking-wider mb-3">Security Key</label>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-white/[0.03] border border-white/10 rounded-xl px-5 py-4 text-white focus:outline-none focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/5 transition-all placeholder:text-white/10"
                required
              />
              <div className="text-right mt-3">
                <a href="#" className="text-[#D4AF37] text-xs font-bold hover:underline opacity-80">Reset Password</a>
              </div>
            </div>

            <button 
              type="submit" 
              className="w-full bg-[#D4AF37] text-[#050508] font-bold py-5 rounded-xl hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all transform active:scale-[0.98]"
            >
              Enter Dashboard
            </button>
          </form>

          <div className="flex items-center gap-4 my-10">
            <div className="flex-1 h-[1px] bg-white/5"></div>
            <span className="text-white/20 text-[10px] font-black uppercase tracking-widest">or verified auth</span>
            <div className="flex-1 h-[1px] bg-white/5"></div>
          </div>

          <button className="w-full bg-transparent border border-white/10 text-white font-bold py-4 rounded-xl hover:bg-white/5 transition-all flex items-center justify-center gap-3">
            <span className="text-sm">Continue with Google Cloud</span>
          </button>

          <p className="text-center text-white/40 text-sm mt-12">
            New to the program? <Link to="/register" className="text-[#D4AF37] font-bold hover:underline">Request Access</Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
