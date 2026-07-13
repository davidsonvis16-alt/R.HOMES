import { useState } from 'react';
import { Heart, Layers, Eye, Calendar, MapPin, BedDouble, Bath, Maximize2, Compass } from 'lucide-react';
import { Property } from '../types';
import { motion } from 'motion/react';

interface FeaturedPropertiesProps {
  properties: Property[];
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  comparedIds: string[];
  onToggleCompare: (id: string) => void;
  onSelectProperty: (property: Property) => void;
  onScheduleViewing: (property: Property) => void;
  darkMode: boolean;
}

export const formatPrice = (price: number, status: 'buy' | 'rent') => {
  if (price >= 1000000) {
    return `$${(price / 1000000).toFixed(1)}M`;
  }
  return `$${price.toLocaleString()}${status === 'rent' ? '/mo' : ''}`;
};

export default function FeaturedProperties({
  properties,
  wishlist,
  onToggleWishlist,
  comparedIds,
  onToggleCompare,
  onSelectProperty,
  onScheduleViewing,
  darkMode
}: FeaturedPropertiesProps) {
  const [filterType, setFilterType] = useState<string>('all');
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  // Filter properties (limit to featured / show high rating)
  const filteredProperties = properties.filter(p => {
    if (filterType === 'all') return true;
    return p.type === filterType;
  });

  const propertyTypes = [
    { id: 'all', label: 'All Estates' },
    { id: 'villa', label: 'Villas' },
    { id: 'penthouse', label: 'Penthouses' },
    { id: 'waterfront', label: 'Waterfront' },
    { id: 'estate', label: 'Grand Estates' },
    { id: 'commercial', label: 'Commercial' }
  ];

  return (
    <section id="listings-section" className="py-24 px-6 max-w-7xl mx-auto">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
        <div>
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
            Featured Residences
          </span>
          <h2 className={`font-serif text-4xl md:text-5xl font-light tracking-tight ${darkMode ? 'text-white' : 'text-black'}`}>
            Our Private Portfolio
          </h2>
        </div>

        {/* Filter Navigation */}
        <div className="flex flex-wrap gap-2 text-xs font-medium uppercase tracking-wider">
          {propertyTypes.map((t) => (
            <button
              key={t.id}
              onClick={() => setFilterType(t.id)}
              className={`px-5 py-3 cursor-pointer transition-all border rounded-full ${
                filterType === t.id
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37] font-semibold'
                  : darkMode
                  ? 'bg-white/5 text-white/70 border-white/10 hover:border-white/30'
                  : 'bg-black/5 text-black/70 border-black/10 hover:border-black/30'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {filteredProperties.length === 0 ? (
        <div className="text-center py-20 border border-dashed border-white/10 glass rounded-lg">
          <Compass className="w-12 h-12 text-[#D4AF37] mx-auto mb-4 animate-spin" />
          <p className="text-gray-400 font-light text-sm">
            No estates match your selected filter criteria.
          </p>
        </div>
      ) : (
        /* Grid container */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProperties.map((property) => {
            const isSaved = wishlist.includes(property.id);
            const isCompared = comparedIds.includes(property.id);
            const isHovered = hoveredCardId === property.id;

            return (
              <motion.div
                key={property.id}
                className={`relative flex flex-col group overflow-hidden border transition-all duration-500 shadow-xl rounded-3xl ${
                  isCompared
                    ? 'border-[#D4AF37]'
                    : darkMode
                    ? 'bg-black/30 border-white/10 hover:border-white/25'
                    : 'bg-white border-black/5 hover:border-[#D4AF37] hover:shadow-2xl'
                }`}
                onMouseEnter={() => setHoveredCardId(property.id)}
                onMouseLeave={() => setHoveredCardId(null)}
                layout
              >
                {/* Image Section */}
                <div className="relative aspect-[4/3] overflow-hidden">
                  <img
                    src={property.image}
                    alt={property.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                    loading="lazy"
                  />

                  {/* Gradient overlays */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent"></div>

                  {/* Badge tags */}
                  <div className="absolute top-4 left-4 flex gap-2">
                    <span className="px-3 py-1 bg-black/60 backdrop-blur-md text-[#D4AF37] text-[9px] font-bold uppercase tracking-widest border border-white/15">
                      For {property.status}
                    </span>
                    {property.luxury && (
                      <span className="px-3 py-1 bg-[#D4AF37] text-black text-[9px] font-bold uppercase tracking-widest">
                        Luxury Elite
                      </span>
                    )}
                  </div>

                  {/* Top-Right Quick Controls */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => onToggleWishlist(property.id)}
                      className={`p-2 rounded-full backdrop-blur-md cursor-pointer transition-colors ${
                        isSaved
                          ? 'bg-red-500 text-white'
                          : 'bg-black/60 text-white hover:bg-[#D4AF37] hover:text-black'
                      }`}
                      title={isSaved ? 'Remove from Wishlist' : 'Add to Wishlist'}
                    >
                      <Heart className="w-3.5 h-3.5" fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                    <button
                      onClick={() => onToggleCompare(property.id)}
                      className={`p-2 rounded-full backdrop-blur-md cursor-pointer transition-colors ${
                        isCompared
                          ? 'bg-[#D4AF37] text-black'
                          : 'bg-black/60 text-white hover:bg-[#D4AF37] hover:text-black'
                      }`}
                      title={isCompared ? 'Remove from Comparison' : 'Compare Property'}
                    >
                      <Layers className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Price overlay at bottom */}
                  <div className="absolute bottom-4 left-4">
                    <span className="text-white font-serif text-2xl font-semibold">
                      {formatPrice(property.price, property.status)}
                    </span>
                  </div>
                </div>

                {/* Content Section */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Location */}
                    <div className="flex items-center gap-1.5 text-[10px] text-gray-400 uppercase tracking-widest mb-2">
                      <MapPin className="w-3 h-3 text-[#D4AF37]" />
                      <span>{property.location}</span>
                    </div>

                    {/* Title */}
                    <h3 className={`font-serif text-xl font-light mb-3 tracking-wide leading-snug group-hover:text-[#D4AF37] transition-colors ${darkMode ? 'text-white' : 'text-black'}`}>
                      {property.title}
                    </h3>

                    {/* Excerpt */}
                    <p className={`text-xs font-light leading-relaxed mb-6 line-clamp-2 ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
                      {property.description}
                    </p>
                  </div>

                  {/* Specifications & CTA Buttons */}
                  <div>
                    {/* Specifications line */}
                    <div className={`flex items-center justify-between border-t border-b py-3 mb-6 text-xs font-light ${darkMode ? 'border-white/10 text-gray-400' : 'border-black/5 text-gray-500'}`}>
                      <div className="flex items-center gap-1.5">
                        <BedDouble className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{property.bedrooms || '—'} Beds</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Bath className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{property.bathrooms || '—'} Baths</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <Maximize2 className="w-3.5 h-3.5 text-[#D4AF37]" />
                        <span>{property.size.toLocaleString()} Sq.Ft.</span>
                      </div>
                    </div>

                    {/* Interactive CTAs */}
                    <div className="grid grid-cols-2 gap-3">
                      <button
                        onClick={() => onSelectProperty(property)}
                        className="py-3 bg-white/5 hover:bg-white/10 text-xs font-semibold uppercase tracking-widest border border-white/10 transition-all cursor-pointer text-center flex items-center justify-center gap-2 rounded-full hover:scale-105 duration-200"
                      >
                        <Eye className="w-3.5 h-3.5 text-[#D4AF37]" />
                        Details
                      </button>
                      <button
                        onClick={() => onScheduleViewing(property)}
                        className="py-3 bg-[#D4AF37] hover:bg-[#bfa032] text-black text-xs font-bold uppercase tracking-widest transition-all cursor-pointer text-center flex items-center justify-center gap-2 shadow-md rounded-full hover:scale-105 duration-200"
                      >
                        <Calendar className="w-3.5 h-3.5" />
                        Viewing
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </section>
  );
}
