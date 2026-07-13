import { useState } from 'react';
import { MapPin, Compass, Search, ZoomIn, ZoomOut, Maximize2 } from 'lucide-react';
import { Property } from '../types';

interface InteractiveMapProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  darkMode: boolean;
}

export default function InteractiveMap({ properties, onSelectProperty, darkMode }: InteractiveMapProps) {
  const [activePinId, setActivePinId] = useState<string | null>(null);
  const [mapZoom, setMapZoom] = useState(1);
  const [searchCity, setSearchCity] = useState('all');

  // Filter coordinates for properties with lat/lng
  const mapProperties = properties.filter(p => {
    if (searchCity === 'all') return true;
    return p.city.toLowerCase() === searchCity.toLowerCase();
  });

  const cities = Array.from(new Set(properties.map(p => p.city)));

  return (
    <section className={`py-24 px-6 transition-colors duration-500 ${darkMode ? 'bg-black' : 'bg-[#FAFAFA]'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
              Cartographic Exploration
            </span>
            <h2 className={`font-serif text-4xl md:text-5xl font-light tracking-tight transition-colors ${
              darkMode ? 'text-white' : 'text-gray-900'
            }`}>
              Interactive Asset Mapping
            </h2>
          </div>

          {/* Quick city selector */}
          <div className="flex items-center gap-2">
            <span className={`text-[10px] uppercase tracking-widest mr-2 ${
              darkMode ? 'text-gray-400' : 'text-gray-500'
            }`}>Filter Region:</span>
            <select
              value={searchCity}
              onChange={(e) => setSearchCity(e.target.value)}
              className={`px-5 py-2.5 text-xs uppercase tracking-wider focus:outline-none focus:border-[#D4AF37] rounded-full appearance-none cursor-pointer pr-10 border transition-all ${
                darkMode
                  ? 'bg-white/5 border-white/10 text-white'
                  : 'bg-black/5 border-black/10 text-black'
              }`}
            >
              <option value="all" className={darkMode ? 'bg-[#0E0E0E] text-white' : 'bg-white text-black'}>All Regions</option>
              {cities.map((city, idx) => (
                <option key={idx} value={city} className={darkMode ? 'bg-[#0E0E0E] text-white' : 'bg-white text-black'}>{city}</option>
              ))}
            </select>
          </div>
        </div>

        {/* Interactive Map Block */}
        <div className={`relative w-full aspect-[16/9] min-h-[500px] border overflow-hidden flex items-center justify-center transition-all rounded-3xl ${
          darkMode ? 'border-white/10 bg-[#0a0a0a]' : 'border-black/5 bg-[#F4F2EE]'
        }`}>
          {/* Simulated Dark/Light Vector Map Background */}
          <div
            className="absolute inset-0 transition-transform duration-300"
            style={{ transform: `scale(${mapZoom})` }}
          >
            {/* SVG Roads & Terrain outline lines for absolute bespoke visual elegance */}
            <svg className={`w-full h-full opacity-20 fill-none transition-all ${
              darkMode ? 'stroke-white/20' : 'stroke-black/15'
            }`} viewBox="0 0 1000 600">
              {/* Landmass boundaries */}
              <path d="M0,150 Q120,130 250,180 T500,220 T750,290 T1000,320 L1000,600 L0,600 Z" className={darkMode ? 'fill-white/3' : 'fill-black/3'} />
              {/* Grid Lines */}
              <line x1="100" y1="0" x2="100" y2="600" strokeDasharray="5,5" />
              <line x1="300" y1="0" x2="300" y2="600" strokeDasharray="5,5" />
              <line x1="500" y1="0" x2="500" y2="600" strokeDasharray="5,5" />
              <line x1="700" y1="0" x2="700" y2="600" strokeDasharray="5,5" />
              <line x1="900" y1="0" x2="900" y2="600" strokeDasharray="5,5" />
              <line x1="0" y1="150" x2="1000" y2="150" strokeDasharray="5,5" />
              <line x1="0" y1="350" x2="1000" y2="350" strokeDasharray="5,5" />
              <line x1="0" y1="500" x2="1000" y2="500" strokeDasharray="5,5" />

              {/* Highway arteries */}
              <path d="M-50,200 Q200,250 400,180 T800,280 T1050,450" stroke="#D4AF37" strokeWidth="1.5" className="opacity-40" />
              <path d="M150,-50 Q250,220 380,420 T720,650" stroke="#D4AF37" strokeWidth="1" className="opacity-20" />
            </svg>

            {/* Custom interactive Pins plotted symmetrically */}
            {mapProperties.slice(0, 15).map((property, idx) => {
              // Standard coordinates mapped into absolute percent grids
              const xPos = 15 + ((idx * 55) % 75);
              const yPos = 20 + ((idx * 45) % 65);
              const isActive = activePinId === property.id;

              return (
                <div
                  key={property.id}
                  className="absolute z-20 cursor-pointer group animate-fade-in"
                  style={{ left: `${xPos}%`, top: `${yPos}%` }}
                  onMouseEnter={() => setActivePinId(property.id)}
                  onMouseLeave={() => setActivePinId(null)}
                  onClick={() => onSelectProperty(property)}
                >
                  {/* Pin element */}
                  <div className="relative">
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                      isActive 
                        ? 'bg-[#D4AF37] scale-110 shadow-2xl' 
                        : darkMode 
                          ? 'bg-black/60 border border-white/25 hover:border-[#D4AF37]'
                          : 'bg-white border border-black/15 hover:border-[#D4AF37] shadow-sm'
                    }`}>
                      <MapPin className={`w-4 h-4 ${isActive ? 'text-black' : 'text-[#D4AF37]'}`} />
                    </div>

                    {/* Ping radar wave ring */}
                    <div className="absolute inset-0 w-8 h-8 rounded-full bg-[#D4AF37]/20 scale-150 animate-ping -z-10"></div>

                    {/* Interactive Tooltip Card */}
                    {isActive && (
                      <div className={`absolute bottom-10 left-1/2 -translate-x-1/2 w-64 p-3 shadow-2xl z-50 text-left transition-all duration-300 border rounded-2xl ${
                        darkMode 
                          ? 'bg-[#0E0E0E] border-white/10 text-white' 
                          : 'bg-white border-black/5 text-gray-900 shadow-gray-200'
                      }`}>
                        <img
                          src={property.image}
                          alt={property.title}
                          className={`w-full aspect-[16/10] object-cover mb-2.5 rounded-lg ${
                            darkMode ? 'border border-white/5' : 'border border-black/5'
                          }`}
                          referrerPolicy="no-referrer"
                        />
                        <div className="px-1">
                          <span className="text-[9px] uppercase tracking-widest text-[#D4AF37] block mb-1">
                            {property.city} • For {property.status}
                          </span>
                          <span className={`text-xs font-serif font-light block leading-tight mb-2 ${
                            darkMode ? 'text-white' : 'text-gray-900 font-medium'
                          }`}>
                            {property.title}
                          </span>
                          <div className={`flex items-center justify-between border-t pt-2 ${
                            darkMode ? 'border-white/5' : 'border-black/5'
                          }`}>
                            <span className="text-[#D4AF37] text-xs font-bold font-mono">
                              ${(property.price / 1000000).toFixed(1)}M
                            </span>
                            <span className={`text-[9px] uppercase tracking-widest font-mono ${
                              darkMode ? 'text-gray-400' : 'text-gray-500'
                            }`}>
                              {property.size.toLocaleString()} Sq.Ft.
                            </span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Compass / Map utilities overlay */}
          <div className="absolute bottom-6 right-6 flex items-center gap-2 z-30">
            <button
              onClick={() => setMapZoom(prev => Math.max(0.8, prev - 0.2))}
              className={`w-10 h-10 border flex items-center justify-center transition-all cursor-pointer rounded-full backdrop-blur-md ${
                darkMode 
                  ? 'bg-black/60 border-white/15 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]' 
                  : 'bg-white/80 border-black/10 text-black hover:text-[#D4AF37] hover:border-[#D4AF37] shadow-sm'
              }`}
              title="Zoom Out"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <button
              onClick={() => setMapZoom(prev => Math.min(2.5, prev + 0.2))}
              className={`w-10 h-10 border flex items-center justify-center transition-all cursor-pointer rounded-full backdrop-blur-md ${
                darkMode 
                  ? 'bg-black/60 border-white/15 text-white hover:text-[#D4AF37] hover:border-[#D4AF37]' 
                  : 'bg-white/80 border-black/10 text-black hover:text-[#D4AF37] hover:border-[#D4AF37] shadow-sm'
              }`}
              title="Zoom In"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
          </div>

          {/* Compass layout overlay */}
          <div className={`absolute top-6 left-6 flex items-center gap-3 z-30 px-4 py-3 border backdrop-blur-md rounded-2xl ${
            darkMode ? 'bg-black/60 border-white/10' : 'bg-white/90 border-black/5 shadow-md'
          }`}>
            <Compass className="w-5 h-5 text-[#D4AF37] animate-pulse" />
            <div className="text-left font-mono text-[9px] uppercase tracking-widest">
              <span className={darkMode ? 'text-white' : 'text-gray-900 font-semibold'}>Liaison Navigation Grid</span>
              <span className={darkMode ? 'text-gray-500' : 'text-gray-400'}>Live coordinates synchronized</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
