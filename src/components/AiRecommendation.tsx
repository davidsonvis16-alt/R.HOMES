import React, { useState } from 'react';
import { Sparkles, MessageSquare, Send, Bot, Check, ArrowRight, Compass, Shield } from 'lucide-react';
import { Property, AiRecommendationResponse } from '../types';
import { motion, AnimatePresence } from 'motion/react';
import { formatPrice } from './FeaturedProperties';

interface AiRecommendationProps {
  properties: Property[];
  onSelectProperty: (property: Property) => void;
  darkMode: boolean;
}

export default function AiRecommendation({ properties, onSelectProperty, darkMode }: AiRecommendationProps) {
  const [userInput, setUserInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  // AI responses
  const [aiMessage, setAiMessage] = useState<string>(
    "Greetings, client. I am your private AI Estates Liaison. Describe your luxurious preferences (e.g. 'I desire an ultra-modern glass villa in Malibu with ocean views and a private wellness spa under $40M') and I will curate perfect acquisitions."
  );
  const [recommendedEstates, setRecommendedEstates] = useState<Property[]>([]);
  const [aiExplanations, setAiExplanations] = useState<Record<string, string>>({});

  const handleAskAI = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim()) return;

    setIsLoading(true);
    setErrorMsg('');
    setRecommendedEstates([]);

    try {
      const response = await fetch('/api/recommendations', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify({
          userQuery: userInput,
          propertyList: properties // Pass the list of actual properties to match
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Server error recommending properties.');
      }

      setAiMessage(data.message);
      setAiExplanations(data.explanations || {});

      // Map matching IDs back to full Property objects
      const matchingIds: string[] = data.recommendedIds || [];
      const matchedProps = properties.filter(p => matchingIds.includes(p.id));
      setRecommendedEstates(matchedProps);

    } catch (err: any) {
      console.error(err);
      setErrorMsg(err.message || 'Connecting to Gemini Liaison failed.');

      // Bespoke elegant fallback suggestions
      setAiMessage("My apologies, client. My connection is currently experiencing high volume. Let me suggest three of our most iconic flagship properties based on luxury status:");
      const fallbacks = properties.filter(p => p.featured || p.luxury).slice(0, 3);
      setRecommendedEstates(fallbacks);
      const fakeExplanations: Record<string, string> = {};
      fallbacks.forEach(p => {
        fakeExplanations[p.id] = `This state-of-the-art ${p.type} in ${p.city} offers premium amenities including smart automation and is highly recommended by our private office.`;
      });
      setAiExplanations(fakeExplanations);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={`py-24 px-6 relative transition-colors duration-500 ${darkMode ? 'bg-[#0E0E0E]' : 'bg-[#FAFAFA]'}`}>
      {/* Background visual graphics */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-[#D4AF37]/5 rounded-full blur-3xl pointer-events-none -z-10 animate-pulse"></div>

      <div className={`max-w-5xl mx-auto border p-8 md:p-12 shadow-2xl relative overflow-hidden rounded-3xl transition-all duration-500 backdrop-blur-md ${
        darkMode 
          ? 'border-white/10 bg-black/40 shadow-black/80' 
          : 'border-black/5 bg-white/70 shadow-gray-200'
      }`}>
        {/* Sparkle banner */}
        <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#D4AF37]/20 to-transparent pointer-events-none"></div>

        {/* Header Title */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-[#D4AF37]/10 rounded-full flex items-center justify-center">
            <Sparkles className="w-5 h-5 text-[#D4AF37]" />
          </div>
          <div className="text-left">
            <span className="text-[#D4AF37] text-[10px] uppercase tracking-[0.3em] font-semibold block">
              Cognitive Concierge
            </span>
            <h3 className={`font-serif text-3xl font-light tracking-tight ${
              darkMode ? 'text-white' : 'text-gray-900 font-medium'
            }`}>
              AI Property Recommendations
            </h3>
          </div>
        </div>

        <p className={`text-sm font-light mb-10 max-w-2xl text-left ${
          darkMode ? 'text-gray-400' : 'text-gray-600'
        }`}>
          Our server-side Gemini 3.5 Liaison analyzes your personal needs and cross-references them against our active portfolio to select matching high-end assets.
        </p>

        {/* Chat / Recommendation Panel */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Chat dialog panel */}
          <div className="lg:col-span-6 flex flex-col h-full justify-between">
            {/* Dialogue Balloon */}
            <div className={`border p-6 shadow-xl text-left relative min-h-[160px] flex flex-col justify-between mb-6 rounded-2xl ${
              darkMode ? 'bg-black/50 border-white/5 text-gray-300' : 'bg-black/5 border-black/5 text-gray-800'
            }`}>
              <div className="flex gap-3">
                <Bot className="w-5 h-5 text-[#D4AF37] shrink-0 mt-1 animate-pulse" />
                <div className="space-y-4">
                  <p className={`text-xs md:text-sm font-light leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-gray-800'
                  }`}>
                    {aiMessage}
                  </p>
                  {errorMsg && (
                    <div className="flex items-center gap-2 text-[10px] font-mono text-amber-500 bg-amber-500/10 p-2 border border-amber-500/20 rounded-lg">
                      <Shield className="w-3.5 h-3.5" />
                      <span>{errorMsg}</span>
                    </div>
                  )}
                </div>
              </div>

              {isLoading && (
                <div className="flex items-center gap-1.5 mt-4 text-[10px] font-mono text-gray-500">
                  <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce"></div>
                  <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-100"></div>
                  <div className="w-1.5 h-1.5 bg-[#D4AF37] rounded-full animate-bounce delay-200"></div>
                  <span>Orchestrating exclusive listings...</span>
                </div>
              )}
            </div>

            {/* Input Form */}
            <form onSubmit={handleAskAI} className="flex gap-2">
              <input
                type="text"
                value={userInput}
                onChange={(e) => setUserInput(e.target.value)}
                placeholder="Describe your luxurious dream estate..."
                disabled={isLoading}
                className={`flex-1 px-5 py-4 border focus:border-[#D4AF37] focus:outline-none text-xs md:text-sm disabled:opacity-50 rounded-full ${
                  darkMode
                    ? 'bg-white/5 border-white/10 text-white placeholder-white/20'
                    : 'bg-black/5 border-black/10 text-black placeholder-black/40'
                }`}
              />
              <button
                type="submit"
                disabled={isLoading}
                className="px-6 bg-[#D4AF37] text-black font-bold uppercase text-xs tracking-widest hover:bg-[#bfa032] transition-colors disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer rounded-full hover:scale-105 duration-200"
              >
                <Send className="w-3.5 h-3.5" />
                Ask
              </button>
            </form>
          </div>

          {/* Right: Matched recommendation cards */}
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className={`text-[10px] uppercase tracking-widest text-left block mb-2 font-mono ${
              darkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>
              Matched Curated Acquisitions ({recommendedEstates.length})
            </span>

            {recommendedEstates.length === 0 ? (
              <div className={`border border-dashed py-12 px-6 text-center flex flex-col items-center justify-center gap-3 rounded-2xl ${
                darkMode ? 'border-white/5 bg-white/1 text-gray-500' : 'border-black/5 bg-black/1 text-gray-400'
              }`}>
                <Compass className="w-8 h-8 text-gray-600 animate-spin" />
                <p className="text-xs font-light">
                  Input criteria to see bespoke recommendations.
                </p>
              </div>
            ) : (
              <div className="space-y-4 max-h-[380px] overflow-y-auto pr-2">
                <AnimatePresence>
                  {recommendedEstates.map((property) => (
                    <motion.div
                      key={property.id}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className={`p-4 border flex gap-4 text-left hover:border-[#D4AF37] transition-all rounded-2xl ${
                        darkMode ? 'bg-black/40 border-white/10' : 'bg-white border-black/5 shadow-sm'
                      }`}
                    >
                      <img
                        src={property.image}
                        alt={property.title}
                        className={`w-24 aspect-[4/3] object-cover cursor-pointer hover:opacity-80 transition-opacity rounded-xl ${
                          darkMode ? 'border border-white/5' : 'border border-black/5'
                        }`}
                        onClick={() => onSelectProperty(property)}
                        referrerPolicy="no-referrer"
                      />
                      <div className="flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex justify-between items-start gap-2">
                            <h4
                              onClick={() => onSelectProperty(property)}
                              className={`font-serif text-sm font-semibold cursor-pointer hover:text-[#D4AF37] transition-colors leading-snug ${
                                darkMode ? 'text-white' : 'text-gray-900'
                              }`}
                            >
                              {property.title}
                            </h4>
                            <span className="text-[#D4AF37] font-semibold text-xs font-mono shrink-0">
                              {formatPrice(property.price, property.status)}
                            </span>
                          </div>
                          <span className="text-[9px] text-gray-400 uppercase tracking-widest mt-1 block">
                            {property.city} • {property.bedrooms} Beds • {property.size.toLocaleString()} Sq.Ft.
                          </span>
                        </div>

                        {/* Custom matching explanation text */}
                        <div className={`mt-2 text-[10px] italic font-light border-t pt-2 leading-relaxed ${
                          darkMode ? 'text-gray-300 border-white/5' : 'text-gray-600 border-black/5'
                        }`}>
                          "{aiExplanations[property.id] || 'Selected based on premium architectural match and prestige.'}"
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
