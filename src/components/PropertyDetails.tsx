import React, { useState, useEffect } from 'react';
import { ArrowLeft, MapPin, Heart, Layers, MessageSquare, ChevronLeft, ChevronRight, Calculator, Map, Award, BookOpen, UserCheck, Play, ArrowRight, ShieldAlert, Check, Maximize2, TrendingUp } from 'lucide-react';
import { Property, Agent } from '../types';
import { formatPrice } from './FeaturedProperties';
import { motion, AnimatePresence } from 'motion/react';
import { ResponsiveContainer, LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';

const getHistoricalData = (price: number, id: string) => {
  // Use property ID to seed some random looking but deterministic variations
  const seed = id.charCodeAt(id.length - 1) || 5;
  const growthRate = 0.05 + (seed % 5) * 0.012; // 5% to 11% annual growth
  
  const years = [2021, 2022, 2023, 2024, 2025, 2026];
  return years.map((year) => {
    // Calculate backwards from current price at year 2026
    const power = 2026 - year;
    const discountFactor = Math.pow(1 + growthRate, -power);
    // Add a tiny random-looking wobble
    const wobble = 1 + (Math.sin(year * seed) * 0.012);
    const estimatedPrice = Math.round(price * discountFactor * wobble);
    
    return {
      year: year.toString(),
      price: year === 2026 ? price : estimatedPrice,
    };
  });
};

interface PropertyDetailsProps {
  property: Property;
  agent: Agent;
  similarProperties: Property[];
  onBack: () => void;
  onSelectProperty: (property: Property) => void;
  wishlist: string[];
  onToggleWishlist: (id: string) => void;
  comparedIds: string[];
  onToggleCompare: (id: string) => void;
  darkMode: boolean;
}

export default function PropertyDetails({
  property,
  agent,
  similarProperties,
  onBack,
  onSelectProperty,
  wishlist,
  onToggleWishlist,
  comparedIds,
  onToggleCompare,
  darkMode
}: PropertyDetailsProps) {
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0E0E0E] border border-[#D4AF37]/40 p-3 shadow-2xl font-mono text-xs">
          <p className="text-gray-400 font-sans text-[9px] uppercase tracking-widest mb-1">
            Year {payload[0].payload.year}
          </p>
          <p className="text-[#D4AF37] font-bold">
            {formatPrice(payload[0].value, property.status)}
          </p>
        </div>
      );
    }
    return null;
  };
  // Image states
  const [activeImgIndex, setActiveImgIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  // Mortgage Calculator state
  const [downPaymentPercent, setDownPaymentPercent] = useState(20);
  const [interestRate, setInterestRate] = useState(6.5);
  const [loanTerm, setLoanTerm] = useState(30);
  const [monthlyPayment, setMonthlyPayment] = useState(0);

  // Before/After comparison slider state (0 to 100 percent)
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);

  // Inquiry message states
  const [inquiryName, setInquiryName] = useState('');
  const [inquirySent, setInquirySent] = useState(false);

  useEffect(() => {
    // Reset active image index when property changes
    setActiveImgIndex(0);
  }, [property]);

  // Calculate Mortgage Math on slide
  useEffect(() => {
    const principal = property.price * (1 - downPaymentPercent / 100);
    const monthlyRate = interestRate / 100 / 12;
    const totalPayments = loanTerm * 12;

    if (monthlyRate === 0) {
      setMonthlyPayment(principal / totalPayments);
      return;
    }

    const calculated =
      (principal * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments))) /
      (Math.pow(1 + monthlyRate, totalPayments) - 1);

    setMonthlyPayment(Math.round(calculated));
  }, [downPaymentPercent, interestRate, loanTerm, property.price]);

  const handleSliderMove = (clientX: number, rectLeft: number, rectWidth: number) => {
    const x = clientX - rectLeft;
    const percentage = Math.max(0, Math.min(100, (x / rectWidth) * 100));
    setSliderPosition(percentage);
  };

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setInquirySent(true);
    setTimeout(() => {
      setInquirySent(false);
      setInquiryName('');
    }, 3000);
  };

  return (
    <div className={`min-h-screen pt-24 pb-16 ${darkMode ? 'bg-black text-white' : 'bg-[#FAF9F6] text-black'}`}>
      <div className="max-w-7xl mx-auto px-6">
        {/* Back and Action Controls Header */}
        <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-4">
          <button
            onClick={onBack}
            className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-[#D4AF37] hover:text-white transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Listings
          </button>

          <div className="flex items-center gap-4">
            <button
              onClick={() => onToggleWishlist(property.id)}
              className={`p-3 rounded-full border transition-all cursor-pointer ${
                wishlist.includes(property.id)
                  ? 'bg-red-500 text-white border-red-500'
                  : 'bg-white/5 border-white/10 hover:border-[#D4AF37]'
              }`}
            >
              <Heart className="w-4 h-4" fill={wishlist.includes(property.id) ? 'currentColor' : 'none'} />
            </button>
            <button
              onClick={() => onToggleCompare(property.id)}
              className={`p-3 rounded-full border transition-all cursor-pointer ${
                comparedIds.includes(property.id)
                  ? 'bg-[#D4AF37] text-black border-[#D4AF37]'
                  : 'bg-white/5 border-white/10 hover:border-[#D4AF37]'
              }`}
            >
              <Layers className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Gallery Showcase Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-12">
          {/* Large Main Active Image */}
          <div className="lg:col-span-8 aspect-[16/10] overflow-hidden relative border border-white/5 group">
            <img
              src={property.gallery[activeImgIndex] || property.image}
              alt={property.title}
              className="w-full h-full object-cover transition-transform duration-700 hover:scale-102 cursor-pointer"
              onClick={() => setLightboxOpen(true)}
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent pointer-events-none"></div>

            {/* Virtual Tour / Lightbox badge */}
            <button
              onClick={() => setLightboxOpen(true)}
              className="absolute bottom-6 right-6 px-4 py-2.5 bg-black/70 hover:bg-[#D4AF37] hover:text-black text-[9px] text-white uppercase tracking-widest font-bold border border-white/15 cursor-pointer flex items-center gap-2"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              Maximize Gallery View
            </button>
          </div>

          {/* Vertical Grid selection thumbnails */}
          <div className="lg:col-span-4 grid grid-cols-3 lg:grid-cols-1 gap-4">
            {property.gallery.map((img, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIndex(idx)}
                className={`relative aspect-[4/3] overflow-hidden border transition-all cursor-pointer ${
                  activeImgIndex === idx ? 'border-[#D4AF37] scale-98 shadow-md' : 'border-white/5 opacity-70 hover:opacity-100'
                }`}
              >
                <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
        </div>

        {/* Property Info split block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-16 items-start">
          {/* Left Column: Specifications & details */}
          <div className="lg:col-span-8 space-y-12 text-left">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-black/40 text-[#D4AF37] text-[9px] font-bold uppercase tracking-widest border border-white/10">
                  Exclusive For {property.status}
                </span>
                <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.2em]">{property.city} Region</span>
              </div>

              <h1 className="font-serif text-3xl md:text-5xl font-light text-white mb-4 leading-tight">
                {property.title}
              </h1>

              <div className="flex flex-wrap items-center gap-6 text-xs text-gray-400 font-light border-b border-white/5 pb-6">
                <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-[#D4AF37]" /> {property.location}</span>
                <span>• Built {property.yearBuilt}</span>
                <span className="text-white font-semibold font-mono text-base ml-auto">Price: {formatPrice(property.price, property.status)}</span>
              </div>
            </div>

            {/* Description */}
            <div>
              <h3 className="font-serif text-xl font-medium mb-4 text-white">The Structural Ethos</h3>
              <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                {property.description}
              </p>
            </div>

            {/* Floor Specifications */}
            <div>
              <h3 className="font-serif text-xl font-medium mb-6 text-white">Spatial Metrics</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                <div className="bg-white/3 border border-white/5 p-4 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Bedrooms</span>
                  <span className="text-xl font-semibold text-white font-serif">{property.bedrooms || '—'} En-Suite</span>
                </div>
                <div className="bg-white/3 border border-white/5 p-4 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Bathrooms</span>
                  <span className="text-xl font-semibold text-white font-serif">{property.bathrooms || '—'} Powder</span>
                </div>
                <div className="bg-white/3 border border-white/5 p-4 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Interior Space</span>
                  <span className="text-xl font-semibold text-white font-serif">{property.size.toLocaleString()} Sq.Ft.</span>
                </div>
                <div className="bg-white/3 border border-white/5 p-4 text-center">
                  <span className="block text-[9px] uppercase tracking-widest text-gray-400 mb-1">Est. Rating</span>
                  <span className="text-xl font-semibold text-[#D4AF37] font-serif">{property.rating} / 5.0</span>
                </div>
              </div>
            </div>

            {/* Amenities Checklist */}
            <div>
              <h3 className="font-serif text-xl font-medium mb-6 text-white">Exclusive Amenities</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 text-xs font-light text-gray-300">
                {property.amenities.map((item, idx) => (
                  <div key={idx} className="flex items-center gap-2.5 py-1">
                    <Check className="w-4 h-4 text-[#D4AF37]" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Before / After Renovation Comparison Slider */}
            <div>
              <h3 className="font-serif text-xl font-medium mb-2 text-white">Renovation Concept</h3>
              <p className="text-xs text-gray-400 font-light mb-6">
                Drag the gold slider bar to preview the state-of-the-art modernist living design upgrade vs blank canvas.
              </p>

              {/* Slider Container */}
              <div
                className="relative aspect-[16/10] overflow-hidden select-none border border-white/10 cursor-ew-resize"
                onMouseMove={(e) => {
                  if (isSliding) {
                    const rect = e.currentTarget.getBoundingClientRect();
                    handleSliderMove(e.clientX, rect.left, rect.width);
                  }
                }}
                onMouseDown={() => setIsSliding(true)}
                onMouseUp={() => setIsSliding(false)}
                onMouseLeave={() => setIsSliding(false)}
                onTouchMove={(e) => {
                  const rect = e.currentTarget.getBoundingClientRect();
                  handleSliderMove(e.touches[0].clientX, rect.left, rect.width);
                }}
                onTouchStart={() => setIsSliding(true)}
                onTouchEnd={() => setIsSliding(false)}
              >
                {/* BEFORE (Classical Concrete / empty) - background */}
                <div className="absolute inset-0">
                  <img
                    src="https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=1200"
                    alt="Before design"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 left-4 bg-black/60 px-2.5 py-1 text-[9px] uppercase tracking-widest text-white/50">
                    Blank Architectural Canvas
                  </div>
                </div>

                {/* AFTER (Modern glass furnished) - overlay clipped */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ clipPath: `polygon(0 0, ${sliderPosition}% 0, ${sliderPosition}% 100%, 0 100%)` }}
                >
                  <img
                    src={property.image}
                    alt="After modern design"
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute bottom-4 right-4 bg-[#D4AF37] px-2.5 py-1 text-[9px] uppercase tracking-widest text-black font-bold">
                    Curated Modernist Upgrade
                  </div>
                </div>

                {/* Slider Drag Handle Bar */}
                <div
                  className="absolute top-0 bottom-0 w-1 bg-[#D4AF37] pointer-events-none"
                  style={{ left: `${sliderPosition}%` }}
                >
                  <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-black border border-[#D4AF37] flex items-center justify-center text-[#D4AF37] font-bold text-xs shadow-2xl">
                    ⇄
                  </div>
                </div>
              </div>
            </div>

            {/* Simulated interactive Location and Amenities map/grids */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-6">
              {/* Nearby Academics */}
              <div className="border-l-2 border-[#D4AF37] pl-5">
                <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-white mb-4">Elite Education</h4>
                <div className="space-y-3.5 text-xs font-light text-gray-300">
                  {property.schools.map((sch, idx) => (
                    <div key={idx} className="flex justify-between items-center">
                      <div>
                        <span className="block text-white font-medium">{sch.name}</span>
                        <span className="text-[10px] text-gray-500">{sch.distance} away</span>
                      </div>
                      <span className="px-2 py-0.5 bg-emerald-500/10 text-emerald-400 font-bold border border-emerald-500/15">{sch.rating}/10</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Nearby Clinics */}
              <div className="border-l-2 border-[#D4AF37] pl-5">
                <h4 className="font-serif text-sm font-semibold uppercase tracking-widest text-white mb-4">Liaison Healthcare</h4>
                <div className="space-y-3.5 text-xs font-light text-gray-300">
                  {property.hospitals.map((hosp, idx) => (
                    <div key={idx}>
                      <span className="block text-white font-medium">{hosp.name}</span>
                      <span className="text-[10px] text-gray-500">{hosp.distance} away • Private ER</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Historical Price Appreciation Chart */}
            <div className="bg-[#0E0E0E] border border-white/10 p-6 md:p-8 space-y-6 text-left">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-[#D4AF37]" />
                  <div>
                    <h4 className="font-serif text-lg font-medium text-white">Historical Price Appreciation</h4>
                    <span className="text-[10px] uppercase tracking-widest text-gray-400 font-mono">5-Year Growth Analysis</span>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500 block">Est. Growth Rate</span>
                    <span className="text-emerald-400 font-semibold font-mono text-xs">
                      +{((1 - Math.pow(getHistoricalData(property.price, property.id)[0].price / property.price, 1/5)) * 100).toFixed(1)}% CAGR
                    </span>
                  </div>
                  <div className="h-8 w-px bg-white/10"></div>
                  <div className="text-right">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500 block">Net appreciation</span>
                    <span className="text-[#D4AF37] font-semibold font-mono text-xs">
                      +{formatPrice(property.price - getHistoricalData(property.price, property.id)[0].price, property.status)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="h-64 w-full relative">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart
                    data={getHistoricalData(property.price, property.id)}
                    margin={{ top: 10, right: 10, left: 10, bottom: 5 }}
                  >
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.03)" vertical={false} />
                    <XAxis
                      dataKey="year"
                      stroke="rgba(255,255,255,0.3)"
                      fontSize={10}
                      fontFamily="monospace"
                      tickLine={false}
                      axisLine={false}
                      dy={10}
                    />
                    <YAxis
                      stroke="rgba(255,255,255,0.3)"
                      fontSize={10}
                      fontFamily="monospace"
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={(val) => {
                        if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
                        if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
                        return `$${val}`;
                      }}
                      dx={-10}
                    />
                    <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'rgba(212, 175, 55, 0.2)', strokeWidth: 1 }} />
                    <Line
                      type="monotone"
                      dataKey="price"
                      stroke="#D4AF37"
                      strokeWidth={2.5}
                      dot={{ fill: '#0E0E0E', stroke: '#D4AF37', strokeWidth: 2, r: 4 }}
                      activeDot={{ fill: '#D4AF37', stroke: '#0E0E0E', strokeWidth: 2, r: 6 }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Mortgage Calculator */}
            <div className="bg-[#0E0E0E] border border-white/10 p-6 md:p-8 rounded-3xl">
              <div className="flex items-center gap-2 mb-6 text-left">
                <Calculator className="w-5 h-5 text-[#D4AF37]" />
                <h4 className="font-serif text-lg font-medium text-white">Investment Calculator</h4>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center text-left">
                {/* Inputs */}
                <div className="space-y-5">
                  <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono">
                      <span>Down Payment</span>
                      <span className="text-[#D4AF37]">{downPaymentPercent}% (${((property.price * downPaymentPercent) / 100 / 1000000).toFixed(1)}M)</span>
                    </div>
                    <input
                      type="range"
                      min="10"
                      max="50"
                      step="5"
                      value={downPaymentPercent}
                      onChange={(e) => setDownPaymentPercent(Number(e.target.value))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono">
                      <span>Annual Interest Rate</span>
                      <span className="text-[#D4AF37]">{interestRate}%</span>
                    </div>
                    <input
                      type="range"
                      min="3.0"
                      max="10.0"
                      step="0.1"
                      value={interestRate}
                      onChange={(e) => setInterestRate(Number(e.target.value))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </div>

                  <div>
                    <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono">
                      <span>Amortization Term</span>
                      <span className="text-[#D4AF37]">{loanTerm} Years</span>
                    </div>
                    <input
                      type="range"
                      min="15"
                      max="30"
                      step="5"
                      value={loanTerm}
                      onChange={(e) => setLoanTerm(Number(e.target.value))}
                      className="w-full accent-[#D4AF37]"
                    />
                  </div>
                </div>

                {/* Monthly Output display */}
                <div className="text-center bg-black/40 border border-white/5 py-8 px-4 flex flex-col justify-center">
                  <span className="text-[10px] uppercase tracking-widest text-gray-500 mb-1 block">Est. Monthly Allocation</span>
                  <span className="font-serif text-3xl md:text-4xl text-[#D4AF37] font-bold block">${monthlyPayment.toLocaleString()}</span>
                  <span className="text-[9px] text-gray-400 font-mono mt-2 block">Principal & Interest only • Taxes vary</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky agent inquiry panel */}
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            {/* Agent Profile Block */}
            <div className="bg-[#0E0E0E] border border-white/10 p-6 shadow-xl text-left rounded-3xl">
              <span className="text-[#D4AF37] text-[8px] uppercase tracking-widest font-mono block mb-4">Assigned Advisor</span>

              <div className="flex items-center gap-4 border-b border-white/5 pb-4 mb-4">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-16 h-16 rounded-full object-cover border border-white/10"
                  referrerPolicy="no-referrer"
                />
                <div>
                  <h4 className="font-serif text-base text-white font-semibold">{agent.name}</h4>
                  <span className="text-[9px] text-[#D4AF37] uppercase tracking-widest block font-mono">{agent.role}</span>
                </div>
              </div>

              <p className="text-xs text-gray-400 font-light leading-relaxed mb-6">
                "{agent.bio}"
              </p>

              {/* Inquiry form */}
              {inquirySent ? (
                <div className="py-6 text-center">
                  <div className="w-12 h-12 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-4">
                    <Check className="w-6 h-6 text-black" />
                  </div>
                  <span className="text-white text-xs font-semibold block">Inquiry Submitted</span>
                  <span className="text-[10px] text-gray-400 font-light mt-1 block">Liaison is reviewing credentials.</span>
                </div>
              ) : (
                <form onSubmit={handleInquirySubmit} className="space-y-4">
                  <input
                    type="text"
                    required
                    placeholder="Your secure name..."
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    className="w-full px-5 py-3 bg-white/5 border border-white/10 text-xs text-white placeholder-white/20 rounded-full"
                  />
                  <input
                    type="email"
                    required
                    placeholder="Your secure email..."
                    className="w-full px-5 py-3 bg-white/5 border border-white/10 text-xs text-white placeholder-white/20 rounded-full"
                  />
                  <textarea
                    rows={3}
                    placeholder="State your requested date or acquisition timeline..."
                    className="w-full px-5 py-3 bg-white/5 border border-white/10 text-xs text-white placeholder-white/20 resize-none rounded-2xl"
                  ></textarea>

                  <button
                    type="submit"
                    className="w-full py-3 bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold uppercase text-xs tracking-widest transition-all cursor-pointer rounded-full"
                  >
                    Transmit Inquiry
                  </button>
                </form>
              )}

              {/* Directly dial via WhatsApp */}
              <div className="mt-4 border-t border-white/5 pt-4">
                <a
                  href={`https://wa.me/${agent.whatsapp}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 border border-emerald-500/30 hover:bg-emerald-500/5 text-emerald-400 text-xs font-bold uppercase tracking-widest text-center flex items-center justify-center gap-2 rounded-full transition-all hover:scale-[1.02] active:scale-95 duration-200"
                >
                  <MessageSquare className="w-4 h-4 text-[#D4AF37]" />
                  Direct WhatsApp Chat
                </a>
              </div>
            </div>

            {/* Luxury trust certification */}
            <div className="border border-white/5 bg-white/1 p-6 text-left space-y-3 rounded-2xl">
              <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-white">
                <Award className="w-4 h-4 text-[#D4AF37]" /> Title Deed Guarantee
              </span>
              <p className="text-[10px] text-gray-400 leading-relaxed font-light">
                This asset listing carries a clean title deed check guaranteed by our compliance partners. Transactions are settled securely via private client ledgers.
              </p>
            </div>
          </div>
        </div>

        {/* Similar Properties Column */}
        {similarProperties.length > 0 && (
          <div className="pt-12 border-t border-white/5 text-left">
            <h3 className="font-serif text-2xl font-light text-white mb-8">Synchronous Offerings</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {similarProperties.map((simProp) => (
                <div
                  key={simProp.id}
                  onClick={() => {
                    onSelectProperty(simProp);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className="bg-[#0E0E0E] border border-white/5 hover:border-white/15 cursor-pointer group transition-all"
                >
                  <div className="aspect-[16/10] overflow-hidden">
                    <img
                      src={simProp.image}
                      alt={simProp.title}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="p-4">
                    <span className="text-[9px] uppercase tracking-widest text-gray-500">{simProp.city} • For {simProp.status}</span>
                    <h4 className="font-serif text-sm text-white mt-1 group-hover:text-[#D4AF37] transition-colors line-clamp-1">{simProp.title}</h4>
                    <span className="text-[#D4AF37] text-xs font-mono font-bold block mt-2">{formatPrice(simProp.price, simProp.status)}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* IMMERSIVE FULLSCREEN LIGHTBOX GALLERY */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-50 bg-black/95 backdrop-blur-md flex flex-col justify-between p-6">
          <div className="flex items-center justify-between text-white border-b border-white/10 pb-4">
            <span className="font-serif text-lg font-light tracking-wide">{property.title}</span>
            <button
              onClick={() => setLightboxOpen(false)}
              className="px-4 py-2 border border-white/15 hover:border-[#D4AF37] hover:text-[#D4AF37] text-xs uppercase tracking-widest font-mono cursor-pointer transition-colors"
            >
              Exit View
            </button>
          </div>

          {/* Main Frame */}
          <div className="flex-1 flex items-center justify-center relative my-4">
            <button
              onClick={() => setActiveImgIndex((prev) => (prev - 1 + property.gallery.length) % property.gallery.length)}
              className="absolute left-4 p-4 rounded-full border border-white/15 text-white hover:text-[#D4AF37] bg-black/40 cursor-pointer"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <img
              src={property.gallery[activeImgIndex]}
              alt={`Full view ${activeImgIndex}`}
              className="max-h-[70vh] max-w-[85vw] object-contain border border-white/5"
              referrerPolicy="no-referrer"
            />

            <button
              onClick={() => setActiveImgIndex((prev) => (prev + 1) % property.gallery.length)}
              className="absolute right-4 p-4 rounded-full border border-white/15 text-white hover:text-[#D4AF37] bg-black/40 cursor-pointer"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-3 py-4">
            {property.gallery.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setActiveImgIndex(idx)}
                className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                  activeImgIndex === idx ? 'bg-[#D4AF37] scale-125' : 'bg-white/20'
                }`}
              />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
