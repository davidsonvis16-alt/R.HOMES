import { useState, useEffect } from 'react';
import { ArrowLeft, ArrowRight, ShieldCheck, Award, MapPin } from 'lucide-react';
import { Property } from '../types';

interface LuxuryShowcaseProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  darkMode: boolean;
}

export default function LuxuryShowcase({ properties, onSelectProperty, darkMode }: LuxuryShowcaseProps) {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Filter ultra-luxury properties
  const luxuryProps = properties.filter(p => p.luxury && p.price > 15000000).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % luxuryProps.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [luxuryProps.length]);

  if (luxuryProps.length === 0) return null;

  const activeProp = luxuryProps[currentIndex];

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + luxuryProps.length) % luxuryProps.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % luxuryProps.length);
  };

  return (
    <section className={`relative w-full overflow-hidden min-h-[80vh] flex flex-col justify-center ${
      darkMode ? 'bg-black text-white' : 'bg-[#fafafa] text-black'
    }`}>
      {/* Background Image Carousel with absolute transition */}
      <div className="absolute inset-0 z-0 transition-all duration-1000">
        <img
          src={activeProp.gallery[1] || activeProp.image}
          alt={activeProp.title}
          className="w-full h-full object-cover transition-opacity duration-1000 scale-105"
          referrerPolicy="no-referrer"
        />
        {/* Soft atmospheric gradient */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/80 to-black/35"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/35"></div>
      </div>

      {/* Main Showcase Layout */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-24 w-full grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left: Text & Data */}
        <div className="lg:col-span-7 text-left text-white">
          <div className="flex items-center gap-2 mb-4">
            <Award className="w-4 h-4 text-[#D4AF37]" />
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.4em]">
              The Private Reserve Series
            </span>
          </div>

          <h3 className="font-serif text-4xl md:text-6xl font-light tracking-tight leading-tight mb-6">
            {activeProp.title}
          </h3>

          <p className="text-sm md:text-base text-gray-300 font-light max-w-xl leading-relaxed mb-8">
            {activeProp.description}
          </p>

          {/* Luxury features layout */}
          <div className="grid grid-cols-2 gap-6 mb-8 max-w-md">
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Price Asset</span>
              <span className="font-serif text-2xl text-[#D4AF37]">${(activeProp.price / 1000000).toFixed(1)} Million</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Location</span>
              <span className="text-sm text-gray-200">{activeProp.city}, California</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Architecture</span>
              <span className="text-sm text-gray-200">Custom Architectural Build</span>
            </div>
            <div>
              <span className="block text-[10px] uppercase tracking-widest text-white/40 mb-1">Interior Area</span>
              <span className="text-sm text-gray-200">{activeProp.size.toLocaleString()} Sq.Ft.</span>
            </div>
          </div>

          <div className="flex gap-4">
            <button
              onClick={() => onSelectProperty(activeProp)}
              className="px-8 py-3 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-[0.2em] hover:bg-[#bfa032] transition-all rounded-full cursor-pointer hover:scale-105 active:scale-95 duration-200"
            >
              Acquire Information
            </button>
          </div>
        </div>

        {/* Right: Interactive Navigation Indicators & Showcase list */}
        <div className="lg:col-span-5 flex flex-col items-start lg:items-end text-white">
          {/* Controls */}
          <div className="flex items-center gap-4 mb-8">
            <button
              onClick={handlePrev}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-[#D4AF37] flex items-center justify-center hover:text-[#D4AF37] transition-all cursor-pointer bg-black/20"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-12 h-12 rounded-full border border-white/20 hover:border-[#D4AF37] flex items-center justify-center hover:text-[#D4AF37] transition-all cursor-pointer bg-black/20"
            >
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Bullet List indicator */}
          <div className="flex flex-col gap-6 text-right w-full max-w-sm hidden lg:block">
            {luxuryProps.map((p, idx) => (
              <button
                key={p.id}
                onClick={() => setCurrentIndex(idx)}
                className={`text-left w-full pl-6 py-4 border-l transition-all cursor-pointer ${
                  currentIndex === idx
                    ? 'border-[#D4AF37] bg-white/5 pl-8'
                    : 'border-white/10 hover:border-white/30 text-white/50 hover:text-white'
                }`}
              >
                <span className="block text-[9px] uppercase tracking-widest text-[#D4AF37] mb-1">0{idx + 1}</span>
                <span className="font-serif text-sm block font-light leading-snug">{p.title}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
