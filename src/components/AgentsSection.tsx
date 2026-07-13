import React, { useState } from 'react';
import { Star, StarHalf, Phone, Mail, MessageSquare, Calendar, Check, X } from 'lucide-react';
import { Agent } from '../types';

interface AgentsSectionProps {
  agents: Agent[];
  darkMode: boolean;
}

export default function AgentsSection({ agents, darkMode }: AgentsSectionProps) {
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);
  const [bookingDate, setBookingDate] = useState('');
  const [bookingTime, setBookingTime] = useState('');
  const [bookingName, setBookingName] = useState('');
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const handleBookSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingDate || !bookingTime || !bookingName || !bookingEmail) {
      alert('Please fill out all booking fields.');
      return;
    }
    // Simulate API booking response
    setBookingSuccess(true);
    setTimeout(() => {
      setBookingSuccess(false);
      setSelectedAgent(null);
      // Reset fields
      setBookingDate('');
      setBookingTime('');
      setBookingName('');
      setBookingEmail('');
    }, 3000);
  };

  return (
    <section className={`py-24 px-6 ${darkMode ? 'bg-[#0E0E0E]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="text-center mb-16">
          <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
            Expert Advisory Guild
          </span>
          <h2 className="font-serif text-4xl md:text-5xl font-light tracking-tight text-shadow">
            Meet Our Private Partners
          </h2>
          <p className={`text-sm font-light max-w-lg mx-auto mt-4 leading-relaxed ${darkMode ? 'text-gray-400' : 'text-gray-600'}`}>
            Bespoke brokerages managed by top-tier real estate liaisons handling discrete global client files.
          </p>
        </div>

        {/* Agents Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {agents.map((agent) => (
            <div
              key={agent.id}
              className={`flex flex-col overflow-hidden border transition-all duration-300 group ${
                darkMode
                  ? 'bg-[#121212] border-white/5 hover:border-[#D4AF37]'
                  : 'bg-[#fafafa] border-black/5 hover:border-[#D4AF37] hover:shadow-xl'
              }`}
            >
              {/* Image Section */}
              <div className="relative aspect-[4/5] overflow-hidden">
                <img
                  src={agent.image}
                  alt={agent.name}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                {/* Rating overlay */}
                <div className="absolute top-4 left-4 bg-black/60 backdrop-blur-md px-2.5 py-1 flex items-center gap-1.5 border border-white/10">
                  <Star className="w-3.5 h-3.5 text-[#D4AF37] fill-current" />
                  <span className="text-[10px] font-bold text-white font-mono">{agent.rating}</span>
                </div>
              </div>

              {/* Info Section */}
              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className={`font-serif text-lg font-medium leading-snug ${darkMode ? 'text-white' : 'text-black'}`}>
                    {agent.name}
                  </h3>
                  <span className="text-[#D4AF37] text-[10px] uppercase tracking-widest font-semibold block mt-1 mb-4">
                    {agent.role}
                  </span>
                  <p className="text-xs text-gray-400 font-light leading-relaxed mb-6 line-clamp-3">
                    {agent.bio}
                  </p>
                </div>

                {/* Communication controls */}
                <div>
                  {/* Languages spoken */}
                  <div className="flex flex-wrap gap-1.5 mb-6">
                    {agent.languages.map((lang, idx) => (
                      <span
                        key={idx}
                        className="px-2 py-0.5 bg-white/5 border border-white/10 text-[9px] font-semibold uppercase tracking-widest text-gray-300"
                      >
                        {lang}
                      </span>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 gap-2 border-t border-white/5 pt-4">
                    {/* WhatsApp inquiry Link */}
                    <a
                      href={`https://wa.me/${agent.whatsapp}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`py-3 text-center text-[10px] uppercase tracking-widest font-bold transition-all flex items-center justify-center gap-1.5 border ${
                        darkMode
                          ? 'border-white/10 text-white hover:bg-white/5'
                          : 'border-black/10 text-black hover:bg-black/5'
                      }`}
                    >
                      <MessageSquare className="w-3.5 h-3.5 text-[#D4AF37]" />
                      WhatsApp
                    </a>

                    {/* Book consultation button */}
                    <button
                      onClick={() => setSelectedAgent(agent)}
                      className="py-3 bg-[#D4AF37] hover:bg-[#bfa032] text-black text-[10px] uppercase tracking-widest font-bold transition-all cursor-pointer flex items-center justify-center gap-1.5"
                    >
                      <Calendar className="w-3.5 h-3.5" />
                      Book Client
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Book Private Consultation Modal */}
      {selectedAgent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md p-4">
          <div className="relative w-full max-w-md bg-[#0F0F0F] border border-white/15 p-8 shadow-2xl">
            {/* Close */}
            <button
              onClick={() => setSelectedAgent(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {bookingSuccess ? (
              <div className="text-center py-10">
                <div className="w-16 h-16 bg-[#D4AF37] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Check className="w-8 h-8 text-black" />
                </div>
                <h4 className="font-serif text-2xl font-light text-white mb-2">Consultation Scheduled</h4>
                <p className="text-sm text-gray-400 font-light max-w-xs mx-auto">
                  A private office liaison representing <span className="text-white font-medium">{selectedAgent.name}</span> will contact you shortly to confirm your booking.
                </p>
              </div>
            ) : (
              <form onSubmit={handleBookSubmit} className="flex flex-col text-left">
                <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.2em] mb-1 font-semibold block">
                  Private Office Booking
                </span>
                <h4 className="font-serif text-2xl font-light text-white mb-6">
                  Consult with {selectedAgent.name.split(' ')[0]}
                </h4>

                <div className="flex items-center gap-4 mb-6 border-b border-white/5 pb-4">
                  <img
                    src={selectedAgent.image}
                    alt={selectedAgent.name}
                    className="w-14 h-14 object-cover rounded-full border border-white/10"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <span className="text-white font-semibold text-sm block">{selectedAgent.name}</span>
                    <span className="text-gray-400 text-xs">{selectedAgent.role}</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">
                      Your Full Name
                    </label>
                    <input
                      type="text"
                      required
                      value={bookingName}
                      onChange={(e) => setBookingName(e.target.value)}
                      placeholder="e.g., Charles Montague"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      value={bookingEmail}
                      onChange={(e) => setBookingEmail(e.target.value)}
                      placeholder="e.g., client@privateoffice.com"
                      className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">
                        Select Date
                      </label>
                      <input
                        type="date"
                        required
                        value={bookingDate}
                        onChange={(e) => setBookingDate(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm cursor-pointer"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5">
                        Select Time
                      </label>
                      <input
                        type="time"
                        required
                        value={bookingTime}
                        onChange={(e) => setBookingTime(e.target.value)}
                        className="w-full px-4 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-sm cursor-pointer"
                      />
                    </div>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold uppercase text-xs tracking-widest mt-8 transition-colors cursor-pointer"
                >
                  Confirm Appointment
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
