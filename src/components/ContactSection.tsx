import React, { useState } from 'react';
import { MapPin, Phone, Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';

interface ContactSectionProps {
  darkMode: boolean;
}

export default function ContactSection({ darkMode }: ContactSectionProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
    interest: 'buy'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      alert('Please fill out all required fields.');
      return;
    }
    // Simulate booking API
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({
        name: '',
        email: '',
        phone: '',
        message: '',
        interest: 'buy'
      });
    }, 4000);
  };

  const offices = [
    {
      city: 'Malibu',
      address: '22800 Pacific Coast Hwy, Malibu, CA',
      phone: '+1 (310) 555-0190',
      email: 'malibu@realityhomes.com'
    },
    {
      city: 'Bel Air',
      address: '10900 Chalon Rd, Bel Air, Los Angeles, CA',
      phone: '+1 (310) 555-0191',
      email: 'belair@realityhomes.com'
    },
    {
      city: 'Miami Bay',
      address: '400 Biscayne Blvd, Miami, FL',
      phone: '+1 (305) 555-0195',
      email: 'miami@realityhomes.com'
    }
  ];

  return (
    <section className={`py-24 px-6 relative overflow-hidden ${darkMode ? 'bg-black' : 'bg-gray-50'}`}>
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Left: Contact Info & Locations */}
          <div className="lg:col-span-5 text-left flex flex-col justify-between">
            <div>
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block font-mono">
                Acquisitions Liaison
              </span>
              <h2 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight mb-6">
                Connect With Us
              </h2>
              <p className="text-sm font-light text-gray-400 leading-relaxed mb-12 max-w-md">
                Our Private Office associates maintain absolute discretion when coordinating property searches, inspections, and contracts. Complete the dossier to enlist advisory.
              </p>

              {/* Office List */}
              <div className="space-y-8 mb-12">
                {offices.map((office, idx) => (
                  <div key={idx} className="border-l border-white/10 pl-6 py-1">
                    <h4 className="font-serif text-lg text-white font-medium mb-2">{office.city} Office</h4>
                    <div className="space-y-1 text-xs text-gray-400 font-light leading-relaxed">
                      <p className="flex items-center gap-2">
                        <MapPin className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {office.address}
                      </p>
                      <p className="flex items-center gap-2">
                        <Phone className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {office.phone}
                      </p>
                      <p className="flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#D4AF37]" />
                        {office.email}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Direct WhatsApp channel */}
            <div className="p-6 bg-[#0E0E0E] border border-white/10 flex items-center justify-between rounded-2xl">
              <div>
                <span className="text-[#D4AF37] text-[8px] uppercase tracking-widest font-mono block">Direct Access</span>
                <span className="text-white text-xs block font-serif italic mt-1">24/7 Concierge Hotline</span>
              </div>
              <a
                href="https://wa.me/13105550190"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 bg-[#D4AF37] hover:bg-[#bfa032] text-black text-[10px] uppercase tracking-widest font-bold flex items-center gap-2 transition-all rounded-full cursor-pointer hover:scale-105 active:scale-95 duration-200"
              >
                <MessageSquare className="w-4 h-4" />
                Live WhatsApp
              </a>
            </div>
          </div>

          {/* Right: Splendid Dossier Inquiry Form */}
          <div className="lg:col-span-7 bg-[#0E0E0E] border border-white/10 p-8 md:p-12 shadow-2xl relative rounded-3xl">
            {isSubmitted ? (
              <div className="h-full flex flex-col items-center justify-center py-16 text-center">
                <CheckCircle className="w-16 h-16 text-[#D4AF37] mb-6 animate-pulse" />
                <h3 className="font-serif text-3xl font-light text-white mb-2">Dossier Registered</h3>
                <p className="text-sm text-gray-400 font-light max-w-sm leading-relaxed">
                  Our Managing Director has received your private acquisition file. A secure Liaison Associate will contact you via email or encrypted line within the next 4 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6 text-left">
                <h3 className="font-serif text-2xl font-light text-white mb-8">Acquisitions Inquiry Dossier</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono pl-2">
                      Your Identity *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g., Sir Charles Montague"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-5 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-xs md:text-sm placeholder-white/20 rounded-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono pl-2">
                      Secure Email *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="e.g., charles@montaguesyndicate.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-5 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-xs md:text-sm placeholder-white/20 rounded-full"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono pl-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      placeholder="e.g., +1 (310) 555-0100"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-5 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-xs md:text-sm placeholder-white/20 rounded-full"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono pl-2">
                      Acquisition Preference
                    </label>
                    <select
                      value={formData.interest}
                      onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                      className="w-full px-5 py-3 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-xs md:text-sm cursor-pointer rounded-full appearance-none pr-8"
                    >
                      <option value="buy" className="bg-[#0E0E0E]">Purchase Properties</option>
                      <option value="rent" className="bg-[#0E0E0E]">Lease Portfolio</option>
                      <option value="commercial" className="bg-[#0E0E0E]">Commercial Syndication</option>
                      <option value="other" className="bg-[#0E0E0E]">Other Advisory</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-400 mb-1.5 font-mono pl-2">
                    Specifications & Desired Criteria *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Provide specific details about your budget, timeline, locations, and architectural tastes..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-5 py-4 bg-white/5 border border-white/10 focus:border-[#D4AF37] focus:outline-none text-white text-xs md:text-sm placeholder-white/20 resize-none rounded-2xl"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-[#D4AF37] hover:bg-[#bfa032] text-black font-bold uppercase text-xs tracking-widest transition-all cursor-pointer flex items-center justify-center gap-2 rounded-full hover:scale-[1.02] active:scale-95 duration-200"
                >
                  <Send className="w-4 h-4" />
                  Transmit Dossier File
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
