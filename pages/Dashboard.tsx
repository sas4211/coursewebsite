
import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { COURSES } from '../constants';
import { Course } from '../types';

const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
  const [showConfetti, setShowConfetti] = useState(false);
  const [userName, setUserName] = useState('Surya Admin');
  const [activeView, setActiveView] = useState<'overview' | 'courses' | 'certificates' | 'settings'>('overview');
  
  // Filtering states
  const [activeTag, setActiveTag] = useState<string>('All');
  const [activeStatus, setActiveStatus] = useState<'All' | 'Completed' | 'In Progress'>('All');

  useEffect(() => {
    const userStr = localStorage.getItem('user');
    if (!userStr) {
      navigate('/login');
      return;
    }
    const user = JSON.parse(userStr);
    setUserName(user.name);

    const savedData = localStorage.getItem('course_progress');
    if (savedData) {
      setCourses(JSON.parse(savedData));
    } else {
      // Initialize with some dummy progress for the premium "active student" feel
      const initialized = COURSES.map(c => ({
        ...c,
        progress: Math.floor(Math.random() * 60) + 10,
        completed: false
      }));
      setCourses(initialized);
      localStorage.setItem('course_progress', JSON.stringify(initialized));
    }
  }, [navigate]);

  const completeCourse = (id: string) => {
    const updated = courses.map(c => 
      c.id === id ? { ...c, progress: 100, completed: true } : c
    );
    setCourses(updated);
    localStorage.setItem('course_progress', JSON.stringify(updated));
    setShowConfetti(true);
    setTimeout(() => setShowConfetti(false), 4000);
  };

  const handleOpenVideo = (videoUrl: string | undefined) => {
    if (videoUrl) {
      setSelectedVideo(videoUrl);
    }
  };

  const categories = useMemo(() => {
    const cats = COURSES.map(c => c.tag.split(' • ')[0]);
    return ['All', ...Array.from(new Set(cats))];
  }, []);

  const filteredCourses = useMemo(() => {
    return courses.filter(course => {
      const categoryMatch = activeTag === 'All' || course.tag.startsWith(activeTag);
      const statusMatch = activeStatus === 'All' || 
        (activeStatus === 'Completed' ? course.completed : !course.completed);
      return categoryMatch && statusMatch;
    });
  }, [courses, activeTag, activeStatus]);

  const resumeCourse = courses.find(c => !c.completed) || courses[0];

  return (
    <div className="bg-[#050508] min-h-screen flex text-white overflow-hidden">
      {/* Sidebar - Dashboard Specific */}
      <aside className="w-64 border-r border-white/5 bg-[#0a0a12] hidden lg:flex flex-col pt-24 pb-8 px-4 flex-shrink-0 z-40">
        <div className="space-y-1">
          <SidebarLink 
            active={activeView === 'overview'} 
            onClick={() => setActiveView('overview')}
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" /></svg>}
            label="Overview" 
          />
          <SidebarLink 
            active={activeView === 'courses'} 
            onClick={() => setActiveView('courses')}
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" /></svg>}
            label="My Learning" 
          />
          <SidebarLink 
            active={activeView === 'certificates'} 
            onClick={() => setActiveView('certificates')}
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>}
            label="Certificates" 
          />
        </div>
        
        <div className="mt-auto border-t border-white/5 pt-6 space-y-1">
          <SidebarLink 
            active={activeView === 'settings'} 
            onClick={() => setActiveView('settings')}
            icon={<svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /></svg>}
            label="Settings" 
          />
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-grow pt-24 pb-20 px-6 lg:px-12 relative overflow-y-auto hide-scrollbar h-screen">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-[#D4AF37]/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-[#3B82F6]/5 rounded-full blur-[100px] pointer-events-none -z-10"></div>

        <div className="max-w-[1200px] mx-auto">
          {activeView === 'overview' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-12"
            >
              {/* Header */}
              <header className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                  <h1 className="text-3xl font-bold mb-1 tracking-tight">Dashboard</h1>
                  <p className="text-white/40 text-sm">Welcome back, {userName}. Here's your progress overview.</p>
                </div>
                <div className="flex items-center gap-4">
                   <div className="px-4 py-2 bg-white/5 border border-white/10 rounded-lg text-xs font-bold text-white/60">
                     Rank: <span className="text-[#D4AF37]">Expert Practitioner</span>
                   </div>
                </div>
              </header>

              {/* Resume Hero Section */}
              {resumeCourse && (
                <section className="relative overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#0a0a12] to-black p-8 lg:p-12 shadow-2xl">
                  <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-[#D4AF37]/5 to-transparent pointer-events-none"></div>
                  <div className="relative z-10 flex flex-col md:flex-row gap-8 items-center">
                    <div className="w-full md:w-2/3">
                      <span className="inline-block px-3 py-1 rounded-full bg-[#D4AF37]/10 text-[#D4AF37] text-[10px] font-black uppercase tracking-widest mb-4">Continue Learning</span>
                      <h2 className="text-2xl lg:text-4xl font-bold mb-4">{resumeCourse.title}</h2>
                      <p className="text-white/50 mb-8 max-w-md line-clamp-2">{resumeCourse.description}</p>
                      
                      <div className="flex flex-wrap items-center gap-6">
                        <button 
                          onClick={() => handleOpenVideo(resumeCourse.videoUrl)}
                          className="px-8 py-3 bg-[#D4AF37] text-[#050508] rounded-xl font-bold text-sm shadow-[0_0_30px_rgba(212,175,55,0.3)] hover:scale-105 transition-all flex items-center gap-2"
                        >
                          <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                          Resume Lesson
                        </button>
                        <div>
                          <span className="text-white/30 text-[11px] font-bold uppercase tracking-wider block mb-1">Overall Progress</span>
                          <div className="flex items-center gap-3 w-48">
                            <div className="flex-grow h-1 bg-white/5 rounded-full overflow-hidden">
                              <div className="h-full bg-[#D4AF37]" style={{ width: `${resumeCourse.progress}%` }}></div>
                            </div>
                            <span className="text-xs font-bold text-[#D4AF37]">{resumeCourse.progress}%</span>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="w-full md:w-1/3 aspect-video rounded-xl bg-white/[0.03] border border-white/10 flex items-center justify-center relative overflow-hidden group cursor-pointer" onClick={() => handleOpenVideo(resumeCourse.videoUrl)}>
                       <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors"></div>
                       <div className="w-12 h-12 rounded-full bg-[#D4AF37]/20 backdrop-blur-md border border-[#D4AF37]/40 flex items-center justify-center text-[#D4AF37] group-hover:scale-110 transition-transform">
                          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                       </div>
                       <span className="absolute bottom-4 left-4 text-[10px] font-bold text-white/40 uppercase tracking-widest">Preview Frame</span>
                    </div>
                  </div>
                </section>
              )}

              {/* Filtering Controls */}
              <section className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-2 border-b border-white/5">
                <div className="flex items-center gap-2 overflow-x-auto hide-scrollbar w-full lg:w-auto pb-2 lg:pb-0">
                  {categories.map(cat => (
                    <button
                      key={cat}
                      onClick={() => setActiveTag(cat)}
                      className={`px-4 py-2 rounded-lg text-xs font-bold whitespace-nowrap transition-all border ${
                        activeTag === cat 
                          ? 'bg-white text-[#050508] border-white shadow-xl' 
                          : 'bg-white/[0.02] text-white/40 border-white/5 hover:border-white/10'
                      }`}
                    >
                      {cat}
                    </button>
                  ))}
                </div>
                <div className="flex items-center gap-4 ml-auto">
                   <div className="flex bg-white/[0.03] p-1 rounded-lg border border-white/5">
                     {(['All', 'Completed', 'In Progress'] as const).map(status => (
                        <button
                          key={status}
                          onClick={() => setActiveStatus(status)}
                          className={`px-4 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
                            activeStatus === status ? 'bg-white/10 text-white' : 'text-white/40 hover:text-white/60'
                          }`}
                        >
                          {status}
                        </button>
                     ))}
                   </div>
                </div>
              </section>

              {/* Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                <AnimatePresence mode="popLayout">
                  {filteredCourses.map((course, idx) => (
                    <motion.div
                      key={course.id}
                      layout
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.95 }}
                      transition={{ duration: 0.4, delay: idx * 0.05 }}
                      className={`group relative flex flex-col bg-[#0a0a12] border ${course.completed ? 'border-[#D4AF37]/30 bg-gradient-to-b from-[#0a0a12] to-[#D4AF37]/5' : 'border-white/5'} p-6 rounded-2xl hover:border-[#D4AF37]/40 transition-all hover:shadow-2xl overflow-hidden`}
                    >
                      {course.completed && (
                        <div className="absolute top-4 right-4 text-[#D4AF37]">
                           <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                        </div>
                      )}
                      
                      <span className="text-[#D4AF37] text-[9px] font-black tracking-widest uppercase mb-2 block">{course.tag}</span>
                      <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                      <p className="text-white/40 text-xs mb-6 line-clamp-2 leading-relaxed">{course.description}</p>
                      
                      <div className="mb-6 mt-auto">
                        <div className="flex justify-between text-[10px] font-bold uppercase tracking-wider mb-2">
                          <span className="text-white/20">Course Progress</span>
                          <span className={`${course.completed ? 'text-[#D4AF37]' : 'text-white/60'}`}>{course.progress}%</span>
                        </div>
                        <div className="w-full h-1 bg-white/[0.03] rounded-full overflow-hidden">
                           <motion.div 
                             initial={{ width: 0 }}
                             animate={{ width: `${course.progress}%` }}
                             className={`h-full ${course.completed ? 'bg-[#D4AF37]' : 'bg-gradient-to-r from-[#D4AF37] to-[#3B82F6]'}`}
                           />
                        </div>
                      </div>

                      <div className="flex items-center gap-3">
                        <button 
                          onClick={() => handleOpenVideo(course.videoUrl)}
                          className={`flex-grow py-2.5 rounded-lg text-xs font-bold transition-all ${
                            course.completed 
                              ? 'bg-white/5 border border-white/10 text-white hover:bg-white/10' 
                              : 'bg-white text-[#050508] hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]'
                          }`}
                        >
                          {course.completed ? 'Watch Again' : 'Resume'}
                        </button>
                        {!course.completed && (
                          <button 
                            onClick={() => completeCourse(course.id)}
                            className="px-4 py-2.5 bg-[#D4AF37]/10 border border-[#D4AF37]/20 rounded-lg text-[#D4AF37] text-xs font-bold hover:bg-[#D4AF37]/20 transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" /></svg>
                            Complete
                          </button>
                        )}
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            </motion.div>
          )}

          {activeView === 'courses' && (
             <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h2 className="text-3xl font-bold tracking-tight">All Courses</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {courses.map((course, idx) => (
                   <motion.div
                    key={course.id}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.4, delay: idx * 0.05 }}
                    className={`group relative flex flex-col bg-[#0a0a12] border border-white/5 p-6 rounded-2xl hover:border-[#D4AF37]/30 transition-all shadow-xl`}
                  >
                    <span className="text-[#D4AF37] text-[9px] font-black tracking-widest uppercase mb-2 block">{course.tag}</span>
                    <h3 className="text-lg font-bold text-white mb-2 line-clamp-1">{course.title}</h3>
                    <p className="text-white/40 text-xs mb-8 line-clamp-2 leading-relaxed">{course.description}</p>
                    
                    <button 
                      onClick={() => handleOpenVideo(course.videoUrl)}
                      className="w-full py-2.5 rounded-lg text-xs font-bold transition-all bg-white text-[#050508] hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]"
                    >
                      View Details
                    </button>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          )}

          {activeView === 'certificates' && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-20 h-20 rounded-full bg-[#D4AF37]/10 border border-[#D4AF37]/20 flex items-center justify-center mx-auto mb-6 text-3xl">📜</div>
              <h2 className="text-2xl font-bold mb-2">Your Certificates</h2>
              <p className="text-white/40 max-w-md mx-auto mb-8">Complete courses to unlock professional-grade certifications for your enterprise profile.</p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {courses.filter(c => c.completed).map(c => (
                  <div key={c.id} className="bg-[#0a0a12] border border-[#D4AF37]/40 p-6 rounded-2xl flex items-center justify-between group hover:bg-[#D4AF37]/5 transition-colors">
                    <div className="text-left">
                      <h4 className="font-bold text-sm">{c.title}</h4>
                      <p className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-widest mt-1">Certified Practitioner</p>
                    </div>
                    <button className="p-2 bg-[#D4AF37]/10 text-[#D4AF37] rounded-lg border border-[#D4AF37]/20 hover:bg-[#D4AF37]/20 transition-all">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    </button>
                  </div>
                ))}
                {courses.filter(c => c.completed).length === 0 && (
                   <div className="col-span-full border border-dashed border-white/10 p-12 rounded-2xl text-white/20 italic">
                      No certificates earned yet. Keep learning!
                   </div>
                )}
              </div>
            </motion.div>
          )}

          {activeView === 'settings' && (
             <motion.div
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="max-w-xl"
             >
               <h2 className="text-2xl font-bold mb-8">Profile Settings</h2>
               <div className="space-y-6">
                  <div className="bg-[#0a0a12] border border-white/5 p-6 rounded-2xl">
                     <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Display Name</label>
                     <input type="text" value={userName} onChange={(e) => setUserName(e.target.value)} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-[#D4AF37] transition-all" />
                  </div>
                  <div className="bg-[#0a0a12] border border-white/5 p-6 rounded-2xl">
                     <label className="block text-[10px] font-black text-white/40 uppercase tracking-widest mb-3">Email Address</label>
                     <input type="email" disabled value="admin@surya.ai" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-sm opacity-50 cursor-not-allowed" />
                  </div>
                  <button className="px-8 py-3 bg-[#D4AF37] text-[#050508] rounded-xl font-bold text-sm shadow-[0_0_20px_rgba(212,175,55,0.2)]">Save Changes</button>
               </div>
             </motion.div>
          )}
        </div>
      </main>

      {/* Video Modal Overlay */}
      <AnimatePresence>
        {selectedVideo && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-[#050508]/95 backdrop-blur-xl flex items-center justify-center p-6"
            onClick={() => setSelectedVideo(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="w-full max-w-[1000px] aspect-video bg-black rounded-3xl overflow-hidden shadow-[0_0_100px_rgba(212,175,55,0.2)] border border-[#D4AF37]/20 relative"
              onClick={(e) => e.stopPropagation()}
            >
              <button 
                onClick={() => setSelectedVideo(null)}
                className="absolute top-6 right-6 z-10 text-white/40 hover:text-white bg-black/50 p-2 rounded-full backdrop-blur-md transition-all"
              >
                <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
              </button>
              <iframe 
                width="100%" 
                height="100%" 
                src={`${selectedVideo}?autoplay=1`}
                title="Course Video" 
                frameBorder="0" 
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                allowFullScreen
              ></iframe>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Confetti Celebration Overlay */}
      <AnimatePresence>
        {showConfetti && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 pointer-events-none z-[110] flex items-center justify-center overflow-hidden"
          >
            {[...Array(60)].map((_, i) => (
              <motion.div
                key={i}
                initial={{ 
                  scale: 0, 
                  x: 0, 
                  y: 500, 
                  opacity: 1,
                  rotate: 0 
                }}
                animate={{ 
                  scale: [0, Math.random() + 0.5, 0], 
                  x: (Math.random() - 0.5) * window.innerWidth, 
                  y: (Math.random() - 1) * window.innerHeight,
                  rotate: Math.random() * 1080,
                  opacity: [1, 1, 0]
                }}
                transition={{ 
                  duration: 2.5 + Math.random() * 1.5, 
                  ease: "easeOut" 
                }}
                className={`absolute w-${Math.floor(Math.random() * 4) + 2} h-${Math.floor(Math.random() * 4) + 2} rounded-sm`}
                style={{ 
                  backgroundColor: i % 2 === 0 ? '#D4AF37' : '#3B82F6',
                  left: '50%',
                  top: '50%'
                }}
              />
            ))}
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 1.5, opacity: 0 }}
              className="bg-[#0a0a12]/80 backdrop-blur-xl border border-[#D4AF37]/40 px-12 py-8 rounded-3xl text-center shadow-[0_0_80px_rgba(212,175,55,0.3)]"
            >
              <span className="text-6xl mb-4 block">🏆</span>
              <h2 className="text-3xl font-bold text-white mb-2">Achievement Unlocked</h2>
              <p className="text-[#D4AF37] font-semibold">Course Module Completed!</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const SidebarLink: React.FC<{ active: boolean, onClick: () => void, icon: React.ReactNode, label: string }> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-lg text-sm font-medium transition-all ${
      active ? 'bg-white/5 text-white shadow-sm' : 'text-white/40 hover:text-white/70 hover:bg-white/[0.02]'
    }`}
  >
    <span className={active ? 'text-[#D4AF37]' : 'text-white/20'}>{icon}</span>
    {label}
  </button>
);

export default Dashboard;
