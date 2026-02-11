
import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import Placeholder from '../components/Placeholder';
import { COURSES, TESTIMONIALS } from '../constants';

const Home: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className="bg-[#050508] min-h-screen overflow-x-hidden">
      {/* SECTION 2: HERO */}
      <section className="min-h-screen pt-[120px] px-6 max-w-[1200px] mx-auto flex flex-col lg:flex-row items-center gap-12 relative">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="lg:w-[55%] z-10"
        >
          <span className="inline-block border border-[#D4AF37]/50 bg-[#D4AF37]/10 text-[#D4AF37] text-[0.75rem] font-medium tracking-[0.1em] uppercase px-4 py-2 rounded-full mb-8">
            ENTERPRISE AI TRAINING
          </span>
          <h1 className="text-white text-[2.8rem] lg:text-[4.5rem] font-bold leading-[1.05] tracking-[-0.03em] mb-8">
            Master <span className="text-[#D4AF37]">AI</span> That Actually Ships
          </h1>
          <p className="text-white/60 text-lg lg:text-xl leading-relaxed max-w-[540px] mb-8">
            20 years in enterprise tech. 6 years at FAANG. I don't teach theory — I teach what gets deployed to production.
          </p>
          <div className="text-white/40 text-sm mb-10 flex flex-wrap gap-x-4 gap-y-2 items-center">
            <span>6,700+ YouTube Subscribers</span>
            <span className="text-[#D4AF37] text-lg">•</span>
            <span>20+ Years Experience</span>
            <span className="text-[#D4AF37] text-lg">•</span>
            <span>Fortune 500 Trained</span>
          </div>
          <div className="flex flex-wrap gap-4">
            <button 
              onClick={() => navigate('/dashboard')}
              className="bg-[#D4AF37] text-[#050508] px-10 py-5 rounded-lg font-bold hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all"
            >
              Explore Courses
            </button>
            <button 
              className="border border-[#D4AF37] text-[#D4AF37] px-10 py-5 rounded-lg font-bold hover:bg-[#D4AF37]/10 transition-all"
            >
              Watch Free
            </button>
          </div>
        </motion.div>

        {/* Floating Image Gallery (8 Placeholders) */}
        <div className="lg:w-[45%] h-[700px] relative hidden lg:block perspective-1000">
          <Placeholder floating label="PHOTO 1" className="absolute" style={{ width: '280px', height: '350px', top: '20px', right: '0', transform: 'rotate(3deg)', zIndex: 3 }} />
          <Placeholder floating label="PHOTO 2" className="absolute" style={{ width: '200px', height: '250px', top: '340px', right: '40px', transform: 'rotate(-2deg)', zIndex: 4 }} />
          <Placeholder floating label="PHOTO 3" className="absolute" style={{ width: '240px', height: '300px', top: '150px', left: '-20px', transform: 'rotate(-4deg)', zIndex: 2 }} />
          <Placeholder floating label="PHOTO 4" className="absolute" style={{ width: '180px', height: '225px', bottom: '40px', left: '160px', transform: 'rotate(5deg)', zIndex: 5 }} />
          <Placeholder floating label="PHOTO 5" className="absolute" style={{ width: '160px', height: '200px', top: '0', left: '60px', transform: 'rotate(-3deg)', zIndex: 1 }} />
          <Placeholder floating label="PHOTO 6" className="absolute" style={{ width: '200px', height: '250px', bottom: '120px', right: '-20px', transform: 'rotate(2deg)', zIndex: 4 }} />
          <Placeholder floating label="PHOTO 7" className="absolute" style={{ width: '150px', height: '190px', top: '60px', left: '220px', transform: 'rotate(6deg)', zIndex: 2 }} />
          <Placeholder floating label="PHOTO 8" className="absolute" style={{ width: '170px', height: '210px', bottom: '80px', left: '10px', transform: 'rotate(-5deg)', zIndex: 3 }} />
        </div>
      </section>

      {/* SECTION 3: COURSES */}
      <section className="py-[120px] px-6 bg-[#050508]">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-[2.5rem] font-semibold text-white mb-6">Premium Courses</h2>
            <div className="w-[60px] h-[3px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-[1000px] mx-auto">
            {COURSES.map((course) => (
              <motion.div 
                key={course.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                whileHover={{ y: -8, borderColor: 'rgba(212,175,55,0.4)', boxShadow: '0 20px 40px rgba(0,0,0,0.4)' }}
                className="bg-[#0a0a12] border border-[#D4AF37]/15 p-10 rounded-2xl transition-all cursor-pointer group relative overflow-hidden"
                onClick={() => navigate('/login')}
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl from-[#D4AF37]/5 to-transparent"></div>
                <span className="text-[#D4AF37] text-[11px] font-bold tracking-[0.15em] uppercase block mb-4">{course.tag}</span>
                <h3 className="text-white text-2xl font-bold mb-4">{course.title}</h3>
                <p className="text-white/60 mb-6 leading-relaxed text-sm">{course.description}</p>
                <div className="flex flex-col gap-4 mt-auto">
                   <p className="text-white/30 text-xs font-medium">{course.meta}</p>
                   <div className="flex items-center justify-between">
                    <span className="text-[#D4AF37] text-3xl font-bold">{course.price}</span>
                    <span className="text-[#D4AF37] text-sm font-semibold group-hover:translate-x-1 transition-transform">Enroll Now →</span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: TESTIMONIALS */}
      <section className="py-[120px] bg-[#0a0a12] overflow-hidden">
        <div className="max-w-[1200px] mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-[2.5rem] font-semibold text-white mb-6">What Students Say</h2>
            <div className="w-[60px] h-[3px] bg-[#D4AF37] mx-auto"></div>
          </div>

          <div className="flex gap-8 overflow-x-auto hide-scrollbar pb-12 px-4 -mx-4 snap-x">
            {TESTIMONIALS.map((t) => (
              <div key={t.id} className="w-[380px] flex-shrink-0 bg-white/[0.03] border border-white/5 p-10 rounded-2xl snap-start hover:border-[#D4AF37]/20 transition-colors">
                <span className="text-[4rem] text-[#D4AF37] opacity-20 font-serif leading-none block mb-[-30px]">“</span>
                <p className="text-white/80 text-lg leading-relaxed mb-8 relative z-10">{t.quote}</p>
                <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                  <div className="w-10 h-10 rounded-full bg-[#D4AF37]/20 border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] font-bold text-sm">
                    {t.name[0]}
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{t.name}</h4>
                    <p className="text-[#D4AF37] text-[11px] font-medium tracking-wide uppercase">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: CTA */}
      <section className="py-[180px] px-6 text-center relative">
        <div className="absolute inset-0 bg-radial-gradient from-[#D4AF37]/10 to-transparent opacity-40 pointer-events-none blur-3xl"></div>
        <div className="max-w-[700px] mx-auto relative z-10">
          <h2 className="text-white text-[3rem] font-bold mb-6">Ready to Build AI That Ships?</h2>
          <p className="text-white/50 text-xl mb-12 max-w-[500px] mx-auto">Join 6,700+ practitioners learning enterprise AI patterns that actually work in production.</p>
          <button 
            onClick={() => navigate('/register')}
            className="bg-[#D4AF37] text-[#050508] text-xl font-bold px-14 py-6 rounded-xl hover:shadow-[0_0_60px_rgba(212,175,55,0.6)] transition-all transform hover:scale-105"
          >
            Get Started Today
          </button>
          <p className="text-white/30 text-sm mt-6 font-medium">Risk-free 30-day money back guarantee</p>
        </div>
      </section>
    </div>
  );
};

export default Home;
