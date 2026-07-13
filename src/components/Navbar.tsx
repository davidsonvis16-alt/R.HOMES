import { useState, useEffect } from 'react';
import { Menu, X, Heart, Layers, PhoneCall, Moon, Sun, Search, MessageSquare } from 'lucide-react';
import { Property } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { logoBase64 } from '../assets/logo';

interface NavbarProps {
  activePage: string;
  setActivePage: (page: string) => void;
  wishlistCount: number;
  comparedCount: number;
  darkMode: boolean;
  setDarkMode: (dark: boolean) => void;
  onOpenCompare: () => void;
}

export default function Navbar({
  activePage,
  setActivePage,
  wishlistCount,
  comparedCount,
  darkMode,
  setDarkMode,
  onOpenCompare
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { id: 'home', label: 'Home' },
    { id: 'buy', label: 'Buy' },
    { id: 'rent', label: 'Rent' },
    { id: 'luxury', label: 'Luxury Estates' },
    { id: 'commercial', label: 'Commercial' },
    { id: 'developments', label: 'New Developments' },
    { id: 'agents', label: 'Agents' },
    { id: 'about', label: 'About' },
    { id: 'blog', label: 'Blog' },
    { id: 'contact', label: 'Contact' }
  ];

  const handleLinkClick = (pageId: string) => {
    setActivePage(pageId);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? darkMode
            ? 'bg-black/80 backdrop-blur-md border-b border-white/10 py-4 shadow-xl'
            : 'bg-white/90 backdrop-blur-md border-b border-black/5 py-4 shadow-lg'
          : 'bg-gradient-to-b from-black/50 to-transparent py-6'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <button
          id="nav-logo"
          onClick={() => handleLinkClick('home')}
          className="flex items-center gap-3 cursor-pointer group text-left"
        >
          <div className={`w-12 h-12 p-1.5 flex items-center justify-center transition-all duration-300 group-hover:scale-105 rounded-full ${
            scrolled ? (darkMode ? 'bg-black/40 border border-white/10' : 'bg-white border border-black/5 shadow-md') : 'bg-white/90 shadow-lg'
          }`}>
            <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx7-mN2a2YBcioS6_HbpMqZN_HoE_NIGMDeD_T67jZvg&s=10" alt="Reality Homes Logo" className="w-full h-full object-contain" />
          </div>
          <div className="flex flex-col text-left">
            <span className={`text-lg font-serif tracking-[0.1em] uppercase leading-none transition-colors duration-300 ${
              scrolled ? (darkMode ? 'text-white' : 'text-black') : 'text-white'
            }`}>
              Reality <span className="font-semibold text-[#D4AF37]">Homes</span>
            </span>
            <span className="text-[7px] uppercase tracking-[0.3em] text-gray-400 mt-1">Global Private Office</span>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden xl:flex items-center gap-8 text-xs font-medium uppercase tracking-[0.15em]">
          {navLinks.map((link) => (
            <button
              key={link.id}
              onClick={() => handleLinkClick(link.id)}
              className={`relative py-1 cursor-pointer hover:text-[#D4AF37] transition-all duration-300 ${
                activePage === link.id
                  ? 'text-[#D4AF37] font-semibold'
                  : scrolled
                  ? darkMode
                    ? 'text-white/80'
                    : 'text-black/80'
                  : 'text-white/90'
              }`}
            >
              {link.label}
              {activePage === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[1px] bg-[#D4AF37]" />
              )}
            </button>
          ))}
        </div>

        {/* Action Controls */}
        <div className="flex items-center gap-4">
          {/* Dark / Light Toggle */}
          <button
            id="theme-toggle"
            onClick={() => setDarkMode(!darkMode)}
            className={`p-2 rounded-full cursor-pointer transition-all ${
              scrolled
                ? darkMode
                  ? 'text-white/80 hover:bg-white/10 hover:text-[#D4AF37]'
                  : 'text-black/80 hover:bg-black/5 hover:text-[#D4AF37]'
                : 'text-white hover:bg-white/10 hover:text-[#D4AF37]'
            }`}
            title={darkMode ? 'Light Theme' : 'Dark Theme'}
          >
            {darkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Wishlist Icon */}
          <button
            id="nav-wishlist-btn"
            onClick={() => handleLinkClick('wishlist')}
            className={`p-2 rounded-full cursor-pointer relative transition-all ${
              scrolled
                ? darkMode
                  ? 'text-white/80 hover:bg-white/10'
                  : 'text-black/80 hover:bg-black/5'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Heart className="w-4 h-4" />
            {wishlistCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-[#D4AF37] text-black text-[9px] font-bold rounded-full flex items-center justify-center animate-pulse">
                {wishlistCount}
              </span>
            )}
          </button>

          {/* Compare Icon */}
          <button
            id="nav-compare-btn"
            onClick={onOpenCompare}
            className={`p-2 rounded-full cursor-pointer relative transition-all ${
              scrolled
                ? darkMode
                  ? 'text-white/80 hover:bg-white/10'
                  : 'text-black/80 hover:bg-black/5'
                : 'text-white hover:bg-white/10'
            }`}
          >
            <Layers className="w-4 h-4" />
            {comparedCount > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-white text-black text-[9px] font-bold rounded-full flex items-center justify-center">
                {comparedCount}
              </span>
            )}
          </button>

          {/* Enquire CTA Button */}
          <button
            id="nav-enquire-btn"
            onClick={() => handleLinkClick('contact')}
            className="hidden md:inline-flex px-6 py-2.5 bg-[#D4AF37] hover:bg-[#bfa032] text-black text-[11px] font-bold uppercase tracking-[0.2em] transition-all duration-300 rounded-full cursor-pointer shadow-lg hover:scale-105 active:scale-95"
          >
            ENQUIRE
          </button>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className={`xl:hidden p-2 cursor-pointer rounded-full hover:bg-white/5 transition-colors ${
              scrolled ? (darkMode ? 'text-white' : 'text-black') : 'text-white'
            }`}
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer with smooth slide-down animation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'calc(100vh - 70px)' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className={`xl:hidden fixed inset-0 top-[70px] z-40 w-full overflow-y-auto border-t border-white/10 ${
              darkMode ? 'bg-[#0A0A0A]/95 backdrop-blur-lg text-white' : 'bg-white/95 backdrop-blur-lg text-black'
            }`}
          >
            <div className="flex flex-col px-6 py-8 gap-5 text-sm font-semibold uppercase tracking-widest">
              {navLinks.map((link) => (
                <button
                  key={link.id}
                  onClick={() => handleLinkClick(link.id)}
                  className={`text-left py-2 border-b ${
                    darkMode ? 'border-white/5' : 'border-black/5'
                  } ${activePage === link.id ? 'text-[#D4AF37] pl-2 font-bold' : 'text-gray-400 hover:text-white'} transition-all`}
                >
                  {link.label}
                </button>
              ))}
              <div className="flex flex-col gap-4 mt-4">
                <button
                  onClick={() => handleLinkClick('wishlist')}
                  className="flex items-center gap-3 py-2 border-b border-white/5 text-gray-400 hover:text-white transition-all"
                >
                  <Heart className="w-4 h-4 text-[#D4AF37]" />
                  Wishlist ({wishlistCount})
                </button>
                <button
                  onClick={() => {
                    onOpenCompare();
                    setMobileMenuOpen(false);
                  }}
                  className="flex items-center gap-3 py-2 border-b border-white/5 text-gray-400 hover:text-white transition-all"
                >
                  <Layers className="w-4 h-4 text-[#D4AF37]" />
                  Compare Properties ({comparedCount})
                </button>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="w-full text-center py-4 bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold uppercase tracking-widest mt-6 rounded-full cursor-pointer shadow-lg active:scale-95 duration-200"
                >
                  Book Private Consultation
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
