
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="bg-[#050508] min-h-screen pt-[160px] pb-20 px-6">
      <div className="max-w-[500px] mx-auto text-center">
        <h1 className="text-white text-4xl font-semibold mb-4">Get in Touch</h1>
        <p className="text-white/60 mb-10">Have a question? Want to collaborate? Drop me a message.</p>

        <form className="text-left space-y-5">
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Name</label>
            <input 
              type="text" 
              className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              placeholder="Your Name"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Email</label>
            <input 
              type="email" 
              className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37]"
              placeholder="your@email.com"
            />
          </div>
          <div>
            <label className="block text-white/80 text-sm font-medium mb-2">Message</label>
            <textarea 
              className="w-full bg-white/[0.03] border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-[#D4AF37] min-h-[150px] resize-y"
              placeholder="How can I help?"
            ></textarea>
          </div>
          <button className="w-full bg-[#D4AF37] text-[#050508] font-bold py-4 rounded-lg hover:shadow-[0_0_40px_rgba(212,175,55,0.4)] transition-all">
            Send Message
          </button>
        </form>

        <p className="text-white/50 text-sm mt-8">
          Or email directly: <a href="mailto:hello@aiwithsurya.com" className="text-[#D4AF37] hover:underline">hello@aiwithsurya.com</a>
        </p>
      </div>
    </div>
  );
};

export default Contact;
