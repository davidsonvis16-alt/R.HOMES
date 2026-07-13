import { useState } from 'react';
import { Star, Quote, Play, X } from 'lucide-react';
import { Testimonial } from '../types';

interface TestimonialsProps {
  testimonials: Testimonial[];
  darkMode: boolean;
}

export default function Testimonials({ testimonials, darkMode }: TestimonialsProps) {
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  const handlePlayVideo = () => {
    // Open a beautiful simulated video player lightbox
    setActiveVideoUrl('https://assets.mixkit.co/videos/preview/mixkit-modern-home-interior-44885-large.mp4');
  };

  return (
    <section className={`py-24 px-6 relative ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
            Client Testimonials
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight">
            Accolades From The Elite
          </h2>
          <p className="text-sm font-light text-gray-400 max-w-md mx-auto mt-4 leading-relaxed">
            Real testimonies from venture capitalists, high-net-worth investors, and luxury homeowners globally.
          </p>
        </div>

        {/* Testimonials grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="bg-[#0E0E0E] border border-white/10 p-8 shadow-xl flex flex-col justify-between relative"
            >
              <Quote className="absolute top-6 right-6 w-8 h-8 text-[#D4AF37] opacity-10" />

              <div>
                {/* Stars */}
                <div className="flex gap-1 mb-6">
                  {Array.from({ length: t.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 text-[#D4AF37] fill-current" />
                  ))}
                </div>

                <p className="text-gray-300 text-xs md:text-sm font-light leading-relaxed mb-8 italic">
                  "{t.text}"
                </p>
              </div>

              {/* Author info */}
              <div className="flex items-center gap-4 border-t border-white/5 pt-6">
                <img
                  src={t.image}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="text-left">
                  <span className="text-white text-sm font-semibold block leading-tight">{t.name}</span>
                  <span className="text-[#D4AF37] text-[10px] uppercase tracking-widest block mt-0.5">{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Video Testimonial Showcase CTA */}
        <div className="border border-white/10 p-8 md:p-12 bg-gradient-to-r from-black/80 to-[#121212] relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8 shadow-2xl">
          <div className="text-left">
            <span className="text-[#D4AF37] text-[9px] uppercase tracking-widest font-mono">Premium Broadcast</span>
            <h3 className="font-serif text-2xl font-light text-white mt-1 mb-3">
              Cinematic client review video
            </h3>
            <p className="text-xs text-gray-400 font-light max-w-md leading-relaxed">
              Witness Sir Charles Montague’s walk-through of his Malibu volcanic basalt acquisition and his experience working with our Private Office partners.
            </p>
          </div>

          <button
            onClick={handlePlayVideo}
            className="px-6 py-4 bg-white/5 border border-white/15 text-white text-xs font-semibold uppercase tracking-[0.2em] hover:text-[#D4AF37] hover:border-[#D4AF37] transition-all flex items-center gap-3 cursor-pointer"
          >
            <Play className="w-4 h-4 text-[#D4AF37]" />
            Watch Video Review
          </button>
        </div>
      </div>

      {/* Video Lightbox Player */}
      {activeVideoUrl && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="relative w-full max-w-4xl aspect-video bg-black border border-white/15">
            <button
              onClick={() => setActiveVideoUrl(null)}
              className="absolute -top-12 right-0 text-white hover:text-[#D4AF37] flex items-center gap-2 cursor-pointer text-xs uppercase tracking-widest"
            >
              <X className="w-5 h-5" /> Close Player
            </button>
            <video
              src={activeVideoUrl}
              autoPlay
              controls
              className="w-full h-full object-contain"
            />
          </div>
        </div>
      )}
    </section>
  );
}
