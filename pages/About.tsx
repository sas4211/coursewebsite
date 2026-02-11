
import React from 'react';
import Placeholder from '../components/Placeholder';

const About: React.FC = () => {
  return (
    <div className="bg-[#050508] min-h-screen pt-[140px] pb-20 px-6">
      <div className="max-w-[1200px] mx-auto text-center mb-16">
        <h1 className="text-white text-5xl font-bold mb-4">About Surya</h1>
        <p className="text-white/60 text-xl">20 years building enterprise technology</p>
      </div>

      <div className="max-w-[1000px] mx-auto grid grid-cols-1 md:grid-cols-[40%_60%] gap-16 items-start">
        <Placeholder label="About Photo" className="aspect-[3/4] shadow-[0_0_60px_rgba(212,175,55,0.1)]" />
        
        <div>
          <h2 className="text-white text-3xl font-semibold mb-6">I Build AI That Ships</h2>
          <div className="space-y-6 text-white/70 text-lg leading-relaxed">
            <p>
              After 20 years in enterprise tech — including 6 years at FAANG and leadership roles at top consulting and enterprise software companies — I've seen what separates AI projects that make it to production from those that don't.
            </p>
            <p>
              I created AI with Surya to share the patterns that actually work. No fluff. No toy demos. Just battle-tested approaches that get deployed to real enterprise environments.
            </p>
          </div>

          <div className="flex flex-wrap gap-4 mt-10">
            {['FAANG Experience', 'Big 4 Consulting', 'Enterprise Software'].map((tag) => (
              <span key={tag} className="bg-[#D4AF37]/10 border border-[#D4AF37]/30 text-[#D4AF37] text-[0.75rem] font-medium tracking-wide uppercase px-4 py-2 rounded-md">
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
