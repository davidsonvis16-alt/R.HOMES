import React, { useState, useEffect, useRef } from 'react';
import { Search, Mic, MicOff, Play, MapPin, Building, DollarSign, Calendar, Sliders } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Property } from '../types';

interface HeroProps {
  onSearch: (filters: {
    status: 'buy' | 'rent';
    location: string;
    propertyType: string;
    priceRange: string;
    beds: string;
    baths: string;
  }) => void;
  properties: Property[];
  darkMode: boolean;
}

export default function Hero({ onSearch, properties, darkMode }: HeroProps) {
  const [status, setStatus] = useState<'buy' | 'rent'>('buy');
  const [locationInput, setLocationInput] = useState('');
  const [propertyType, setPropertyType] = useState('all');
  const [priceRange, setPriceRange] = useState('all');
  const [beds, setBeds] = useState('all');
  const [baths, setBaths] = useState('all');

  // Autocomplete location state
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);

  // Voice Search states
  const [isListening, setIsListening] = useState(false);
  const [voiceTranscript, setVoiceTranscript] = useState('');
  const [voiceError, setVoiceError] = useState('');

  // Counter states for animated stats
  const [stats, setStats] = useState({
    sales: 0,
    listings: 0,
    offices: 0,
    rating: 0
  });

  // Unique list of cities for autocomplete
  const cities = Array.from(new Set(properties.map(p => p.city)));

  useEffect(() => {
    // Staggered animate counters up to targets
    const duration = 2000;
    const steps = 60;
    const stepTime = duration / steps;
    let currentStep = 0;

    const interval = setInterval(() => {
      currentStep++;
      setStats({
        sales: Math.min(Math.round((1.2 / steps) * currentStep * 10) / 10, 1.2),
        listings: Math.min(Math.round((428 / steps) * currentStep), 428),
        offices: Math.min(Math.round((18 / steps) * currentStep), 18),
        rating: Math.min(Math.round((99.8 / steps) * currentStep * 10) / 10, 99.8)
      });

      if (currentStep >= steps) {
        clearInterval(interval);
      }
    }, stepTime);

    return () => clearInterval(interval);
  }, []);

  // Autocomplete Logic
  const handleLocationChange = (val: string) => {
    setLocationInput(val);
    if (val.trim() === '') {
      setSuggestions([]);
      setShowSuggestions(false);
      return;
    }
    const filtered = cities.filter(city =>
      city.toLowerCase().includes(val.toLowerCase())
    );
    setSuggestions(filtered);
    setShowSuggestions(true);
  };

  const handleSelectSuggestion = (city: string) => {
    setLocationInput(city);
    setSuggestions([]);
    setShowSuggestions(false);
  };

  // Voice search using Web Speech API
  const handleVoiceSearch = () => {
    const SpeechRecognition =
      (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      setVoiceError('Voice search is not supported in this browser.');
      setTimeout(() => setVoiceError(''), 3000);
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.continuous = false;
    recognition.lang = 'en-US';
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = () => {
      setIsListening(true);
      setVoiceError('');
    };

    recognition.onerror = (event: any) => {
      console.error(event);
      setVoiceError('Could not recognize voice. Try again.');
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognition.onresult = (event: any) => {
      const resultText = event.results[0][0].transcript;
      setVoiceTranscript(resultText);

      // Simple parsing of transcript to fill values
      const lower = resultText.toLowerCase();

      // Look for locations
      for (const city of cities) {
        if (lower.includes(city.toLowerCase())) {
          setLocationInput(city);
        }
      }

      // Look for Buy / Rent
      if (lower.includes('rent') || lower.includes('lease')) {
        setStatus('rent');
      } else if (lower.includes('buy') || lower.includes('purchase')) {
        setStatus('buy');
      }

      // Look for Property type
      if (lower.includes('villa') || lower.includes('mansion')) {
        setPropertyType('villa');
      } else if (lower.includes('penthouse') || lower.includes('apartment')) {
        setPropertyType('penthouse');
      } else if (lower.includes('waterfront') || lower.includes('beach')) {
        setPropertyType('waterfront');
      } else if (lower.includes('commercial') || lower.includes('office')) {
        setPropertyType('commercial');
      }

      // Look for Beds
      if (lower.includes('3 bed') || lower.includes('three bed')) {
        setBeds('3');
      } else if (lower.includes('4 bed') || lower.includes('four bed')) {
        setBeds('4');
      } else if (lower.includes('5 bed') || lower.includes('five bed')) {
        setBeds('5');
      } else if (lower.includes('6 bed') || lower.includes('six bed')) {
        setBeds('6');
      }

      // Automatically search after a small delay
      setTimeout(() => {
        handleSubmit();
      }, 800);
    };

    recognition.start();
  };

  const handleSubmit = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    onSearch({
      status,
      location: locationInput,
      propertyType,
      priceRange,
      beds,
      baths,
    });

    // Smooth scroll down to featured properties section
    const element = document.getElementById('listings-section');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <header className="relative min-h-screen flex flex-col justify-between overflow-hidden">
      {/* Cinematic Fullscreen Background */}
      <div className="absolute inset-0 z-0">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover scale-105"
          poster="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1920"
        >
          <source
            src="https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-42250-large.mp4"
            type="video/mp4"
          />
        </video>
        {/* Dark overlay with soft elegant gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/40 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/20"></div>
      </div>

      {/* Main Hero Caption */}
      <div className="relative z-10 flex-1 flex flex-col justify-center max-w-7xl mx-auto px-6 pt-32 pb-12 w-full">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1 }}
          >
            <span className="text-[#D4AF37] text-sm font-semibold uppercase tracking-[0.4em] mb-4 block">
              The Art of Exceptional Living
            </span>
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-tight text-white mb-6 font-light tracking-tight">
              The Obsidian <br />
              <span className="font-medium">Estates</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 max-w-xl mb-12 leading-relaxed font-light">
              An architectural masterpiece carved into Malibu’s coastline, delivering 14,200 Sq.Ft. of pure design prestige and endless Pacific Ocean vistas.
            </p>
          </motion.div>

          {/* Search Panel Container */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.3 }}
            className="w-full max-w-4xl"
          >
            {/* Status Tabs (Buy / Rent) */}
            <div className="flex gap-2 mb-3">
              <button
                onClick={() => setStatus('buy')}
                className={`px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer rounded-full ${
                  status === 'buy'
                    ? 'bg-[#D4AF37] text-black shadow-lg'
                    : 'bg-black/40 text-white hover:bg-black/60 backdrop-blur-md'
                }`}
              >
                Buy Properties
              </button>
              <button
                onClick={() => setStatus('rent')}
                className={`px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] transition-all cursor-pointer rounded-full ${
                  status === 'rent'
                    ? 'bg-[#D4AF37] text-black shadow-lg'
                    : 'bg-black/40 text-white hover:bg-black/60 backdrop-blur-md'
                }`}
              >
                Rent Portfolio
              </button>
            </div>

            {/* Main glassmorphic search form */}
            <form
              onSubmit={handleSubmit}
              className="bg-black/40 backdrop-blur-xl border border-white/10 p-6 md:p-8 flex flex-col gap-6 shadow-2xl relative rounded-3xl"
            >
              {/* Row 1: Location Input & Auto-complete */}
              <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                <div className="md:col-span-8 relative">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2 pl-2">
                    Exclusive Location
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                    <input
                      type="text"
                      placeholder="e.g., Malibu, Bel Air, Miami, Beverly Hills..."
                      value={locationInput}
                      onChange={(e) => handleLocationChange(e.target.value)}
                      onFocus={() => { if (suggestions.length > 0) setShowSuggestions(true); }}
                      className="w-full pl-12 pr-12 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm placeholder-white/30 rounded-full font-light transition-all"
                    />

                    {/* Voice mic triggers */}
                    <button
                      type="button"
                      onClick={handleVoiceSearch}
                      className={`absolute right-4 top-1/2 -translate-y-1/2 p-1.5 rounded-full cursor-pointer transition-colors ${
                        isListening ? 'bg-red-500 text-white animate-pulse' : 'text-gray-400 hover:text-[#D4AF37]'
                      }`}
                      title="Search by voice"
                    >
                      {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
                    </button>
                  </div>

                  {/* Autocomplete dropdown list */}
                  <AnimatePresence>
                    {showSuggestions && suggestions.length > 0 && (
                      <motion.ul
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 10 }}
                        className="absolute left-0 w-full mt-2 bg-[#0E0E0E] border border-white/10 z-50 shadow-2xl max-h-48 overflow-y-auto rounded-2xl"
                      >
                        {suggestions.map((city, idx) => (
                          <li key={idx}>
                            <button
                              type="button"
                              onClick={() => handleSelectSuggestion(city)}
                              className="w-full text-left px-5 py-3 text-xs hover:bg-white/5 text-white/90 hover:text-white transition-colors border-b border-white/5 first:rounded-t-2xl last:rounded-b-2xl"
                            >
                              {city}
                            </button>
                          </li>
                        ))}
                      </motion.ul>
                    )}
                  </AnimatePresence>
                </div>

                {/* Property Type Dropdown */}
                <div className="md:col-span-4">
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2 pl-2">
                    Property Type
                  </label>
                  <div className="relative">
                    <Building className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                    <select
                      value={propertyType}
                      onChange={(e) => setPropertyType(e.target.value)}
                      className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm rounded-full font-light transition-all appearance-none cursor-pointer"
                    >
                      <option value="all" className="bg-[#0E0E0E]">All Types</option>
                      <option value="villa" className="bg-[#0E0E0E]">Luxury Villa</option>
                      <option value="penthouse" className="bg-[#0E0E0E]">Exclusive Penthouse</option>
                      <option value="waterfront" className="bg-[#0E0E0E]">Waterfront Estate</option>
                      <option value="commercial" className="bg-[#0E0E0E]">Commercial Development</option>
                      <option value="estate" className="bg-[#0E0E0E]">Grand Estate</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Row 2: Price Range, Beds, Baths & Action */}
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 items-end">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2 pl-2">
                    Price Range
                  </label>
                  <div className="relative">
                    <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#D4AF37]" />
                    <select
                      value={priceRange}
                      onChange={(e) => setPriceRange(e.target.value)}
                      className="w-full pl-12 pr-6 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm rounded-full font-light transition-all appearance-none cursor-pointer"
                    >
                      <option value="all" className="bg-[#0E0E0E]">Any Budget</option>
                      {status === 'buy' ? (
                        <>
                          <option value="0-5M" className="bg-[#0E0E0E]">Under $5M</option>
                          <option value="5M-15M" className="bg-[#0E0E0E]">$5M - $15M</option>
                          <option value="15M-30M" className="bg-[#0E0E0E]">$15M - $30M</option>
                          <option value="30M+" className="bg-[#0E0E0E]">$30M+</option>
                        </>
                      ) : (
                        <>
                          <option value="0-15K" className="bg-[#0E0E0E]">Under $15K/mo</option>
                          <option value="15K-30K" className="bg-[#0E0E0E]">$15K - $30K/mo</option>
                          <option value="30K-50K" className="bg-[#0E0E0E]">$30K - $50K/mo</option>
                          <option value="50K+" className="bg-[#0E0E0E]">$50K+/mo</option>
                        </>
                      )}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2 pl-2">
                    Min Bedrooms
                  </label>
                  <select
                    value={beds}
                    onChange={(e) => setBeds(e.target.value)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm rounded-full font-light transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-[#0E0E0E]">Any Beds</option>
                    <option value="3" className="bg-[#0E0E0E]">3+ Beds</option>
                    <option value="4" className="bg-[#0E0E0E]">4+ Beds</option>
                    <option value="5" className="bg-[#0E0E0E]">5+ Beds</option>
                    <option value="6" className="bg-[#0E0E0E]">6+ Beds</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-2 pl-2">
                    Min Bathrooms
                  </label>
                  <select
                    value={baths}
                    onChange={(e) => setBaths(e.target.value)}
                    className="w-full px-6 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm rounded-full font-light transition-all appearance-none cursor-pointer"
                  >
                    <option value="all" className="bg-[#0E0E0E]">Any Baths</option>
                    <option value="3" className="bg-[#0E0E0E]">3+ Baths</option>
                    <option value="4" className="bg-[#0E0E0E]">4+ Baths</option>
                    <option value="5" className="bg-[#0E0E0E]">5+ Baths</option>
                  </select>
                </div>

                {/* Submit button */}
                <div>
                  <button
                    type="submit"
                    className="w-full py-4 bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold uppercase text-xs tracking-[0.2em] shadow-lg transition-all rounded-full cursor-pointer flex items-center justify-center gap-2 hover:scale-[1.03] active:scale-95 duration-200"
                  >
                    <Search className="w-4 h-4" />
                    Refine Search
                  </button>
                </div>
              </div>

              {/* Status or transcription text */}
              {voiceTranscript && (
                <p className="text-[10px] font-mono text-gray-400 text-left -mt-2">
                  Voice command received: <span className="text-[#D4AF37] italic">"{voiceTranscript}"</span>
                </p>
              )}
              {voiceError && (
                <p className="text-[10px] font-mono text-red-400 text-left -mt-2">
                  {voiceError}
                </p>
              )}
            </form>
          </motion.div>
        </div>
      </div>

      {/* Stats overlay / bar at bottom */}
      <div className="relative z-10 w-full glass border-t border-white/10 p-8">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col text-left">
            <span className="text-[#D4AF37] font-serif text-3xl md:text-4xl font-medium tracking-tight">
              ${stats.sales}B+
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">
              Private Asset Sales
            </span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-white font-serif text-3xl md:text-4xl font-medium tracking-tight">
              {stats.listings}+
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">
              Curated Estates Available
            </span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-white font-serif text-3xl md:text-4xl font-medium tracking-tight">
              {stats.offices}
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">
              Global Private Offices
            </span>
          </div>
          <div className="flex flex-col text-left">
            <span className="text-[#D4AF37] font-serif text-3xl md:text-4xl font-medium tracking-tight">
              {stats.rating}%
            </span>
            <span className="text-[10px] uppercase tracking-[0.2em] text-white/50 mt-1">
              Client Retention Rate
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}
