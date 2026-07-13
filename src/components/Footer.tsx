import React, { useState } from 'react';
import { ShieldCheck, Award, MessageSquare, Mail, Send, Github, Facebook, Instagram, Linkedin, ArrowUp } from 'lucide-react';
import { partnerBrands } from '../data/properties';

interface FooterProps {
  setActivePage: (page: string) => void;
  darkMode: boolean;
}

export default function Footer({ setActivePage, darkMode }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setTimeout(() => {
      setSubscribed(false);
      setEmail('');
    }, 4000);
  };

  const handleLinkClick = (pageId: string) => {
    setActivePage(pageId);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className={`w-full relative z-10 transition-colors duration-500 border-t pt-16 pb-8 ${
      darkMode 
        ? 'text-white bg-[#060606] border-white/10' 
        : 'text-gray-900 bg-white border-black/5'
    }`}>
      {/* Infinite Partner Marquee banner at top */}
      <div className={`w-full overflow-hidden pb-12 mb-16 relative border-b ${
        darkMode ? 'border-white/5' : 'border-black/5'
      }`}>
        <span className={`block text-center text-[10px] uppercase tracking-[0.4em] mb-8 ${
          darkMode ? 'text-white/40' : 'text-gray-400'
        }`}>
          Affiliated Elite Syndicates
        </span>
        {/* Infinite scrolling block using keyframe layout */}
        <div className="flex w-[200%] gap-12 animate-[marquee_25s_linear_infinite]">
          <div className="flex justify-around items-center min-w-full gap-8">
            {partnerBrands.map((brand, idx) => (
              <span
                key={idx}
                className={`font-serif text-sm md:text-lg font-light tracking-[0.2em] transition-colors uppercase select-none cursor-default ${
                  darkMode ? 'text-white/30 hover:text-white' : 'text-black/30 hover:text-black'
                }`}
              >
                {brand}
              </span>
            ))}
          </div>
          <div className="flex justify-around items-center min-w-full gap-8">
            {partnerBrands.map((brand, idx) => (
              <span
                key={`dup-${idx}`}
                className={`font-serif text-sm md:text-lg font-light tracking-[0.2em] transition-colors uppercase select-none cursor-default ${
                  darkMode ? 'text-white/30 hover:text-white' : 'text-black/30 hover:text-black'
                }`}
              >
                {brand}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main Grid Content */}
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 items-start text-left mb-16">
        {/* Brand identity */}
        <div className="lg:col-span-4 space-y-6">
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleLinkClick('home')}>
            <div className="w-8 h-8 bg-[#D4AF37] text-black font-serif font-bold text-base rounded-full flex items-center justify-center shadow-md">
              R
            </div>
            <span className="text-lg font-light tracking-[0.2em] uppercase">
              Reality <span className="font-semibold text-[#D4AF37]">Homes</span>
            </span>
          </div>

          <p className={`text-xs font-light leading-relaxed max-w-sm ${
            darkMode ? 'text-gray-500' : 'text-gray-600'
          }`}>
            Reality Homes is a global, discrete brokerage syndication handling high-end acquisitions, architectural masterworks, and off-market waterfront assets.
          </p>

          {/* Social Links */}
          <div className={`flex items-center gap-4 ${
            darkMode ? 'text-gray-500' : 'text-gray-400'
          }`}>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Facebook className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Instagram className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Linkedin className="w-4 h-4" /></a>
            <a href="#" className="hover:text-[#D4AF37] transition-colors"><Github className="w-4 h-4" /></a>
          </div>
        </div>

        {/* Quick Links Column */}
        <div className="lg:col-span-2 space-y-4">
          <h5 className={`text-[10px] uppercase tracking-widest font-bold ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>Acquisitions</h5>
          <div className={`flex flex-col gap-2.5 text-xs ${
            darkMode ? 'text-gray-500' : 'text-gray-600'
          }`}>
            <button onClick={() => handleLinkClick('buy')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Buy Properties</button>
            <button onClick={() => handleLinkClick('rent')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Rent Portfolio</button>
            <button onClick={() => handleLinkClick('luxury')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Luxury Estates</button>
            <button onClick={() => handleLinkClick('commercial')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Commercial Portfolio</button>
          </div>
        </div>

        {/* About / Press Column */}
        <div className="lg:col-span-2 space-y-4">
          <h5 className={`text-[10px] uppercase tracking-widest font-bold ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>Advisory</h5>
          <div className={`flex flex-col gap-2.5 text-xs ${
            darkMode ? 'text-gray-500' : 'text-gray-600'
          }`}>
            <button onClick={() => handleLinkClick('agents')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Private Partners</button>
            <button onClick={() => handleLinkClick('about')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Our Ethos</button>
            <button onClick={() => handleLinkClick('blog')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Magazine</button>
            <button onClick={() => handleLinkClick('contact')} className={`text-left cursor-pointer transition-colors ${darkMode ? 'hover:text-white' : 'hover:text-[#D4AF37]'}`}>Book Private Dossier</button>
          </div>
        </div>

        {/* Newsletter Signup form */}
        <div className="lg:col-span-4 space-y-4">
          <h5 className={`text-[10px] uppercase tracking-widest font-bold ${
            darkMode ? 'text-gray-400' : 'text-gray-500'
          }`}>The Reality Journal</h5>
          <p className={`text-xs font-light leading-relaxed ${
            darkMode ? 'text-gray-500' : 'text-gray-600'
          }`}>
            Subscribe to receive private off-market listings, market metrics, and exclusive magazine releases.
          </p>

          {subscribed ? (
            <p className="text-[#D4AF37] text-xs font-serif italic">
              Thank you. You have been added to our discrete private registry.
            </p>
          ) : (
            <form onSubmit={handleSubscribe} className={`flex gap-2 border p-1 rounded-full ${
              darkMode ? 'border-white/10 bg-white/5' : 'border-black/10 bg-black/5'
            }`}>
              <input
                type="email"
                required
                placeholder="Enter elite email address..."
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={`flex-1 bg-transparent border-none text-xs focus:outline-none pl-4 rounded-full ${
                  darkMode ? 'text-white placeholder-white/20' : 'text-black placeholder-black/40'
                }`}
              />
              <button
                type="submit"
                className="p-2.5 bg-[#D4AF37] text-black hover:bg-[#bfa032] transition-all cursor-pointer rounded-full"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          )}
        </div>
      </div>

      {/* Trust awards / Certifications */}
      <div className={`max-w-7xl mx-auto px-6 border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-xs font-light ${
        darkMode ? 'border-white/5 text-gray-600' : 'border-black/5 text-gray-500'
      }`}>
        <div className="flex flex-wrap gap-6 items-center">
          <span className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            Best International Brokerage 2026
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-4 h-4 text-[#D4AF37]" />
            Encrypted Client Ledger Certified
          </span>
        </div>

        <div>
          <span>© 2026 Reality Homes Private Office. All Rights Reserved.</span>
        </div>
      </div>
    </footer>
  );
}
