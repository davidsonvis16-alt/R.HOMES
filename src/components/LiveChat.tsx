import { useState, useEffect, useRef } from 'react';
import { MessageSquare, X, Send, Bot, Calendar, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export default function LiveChat() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Array<{ sender: 'user' | 'bot'; text: string; time: string }>>([
    {
      sender: 'bot',
      text: 'Welcome to Reality Homes private live chat. I am your direct Private Office digital liaison. How can I facilitate your property exploration today?',
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg = {
      sender: 'user' as const,
      text,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Simulate elite bot responses after 1.5 seconds
    setTimeout(() => {
      let botText = "Thank you for enlisting our office. Your query has been logged on our secure servers, and a Managing Associate representing that region will contact you shortly.";
      const lower = text.toLowerCase();

      if (lower.includes('price') || lower.includes('cost') || lower.includes('million') || lower.includes('budget')) {
        botText = "Our acquisitions portfolio contains assets starting from $2.5M up to $85M+. Our Private Office will be delighted to prepare a custom asset dossier aligned with your specific financial goals.";
      } else if (lower.includes('viewing') || lower.includes('visit') || lower.includes('appointment')) {
        botText = "We coordinate direct private helicopter or luxury transport viewings for verified clients. Please click 'Book Client' on any agent card to submit your date preferences.";
      } else if (lower.includes('off-market') || lower.includes('private') || lower.includes('secret')) {
        botText = "Over 40% of our premium waterfront and cliffside acquisitions are kept entirely off-market. We would be pleased to extend an invitation to our Private Syndicate upon verification.";
      }

      const botMsg = {
        sender: 'bot' as const,
        text: botText,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setIsTyping(false);
      setMessages((prev) => [...prev, botMsg]);
    }, 1500);
  };

  const suggestions = [
    'Enquire about Off-Market listings',
    'How do I schedule a viewing?',
    'Private Office syndication credentials'
  ];

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {/* Floating Chat Bubble */}
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            onClick={() => setIsOpen(true)}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0, opacity: 0 }}
            className="w-14 h-14 bg-[#D4AF37] hover:bg-[#bfa032] text-black rounded-full flex items-center justify-center shadow-2xl cursor-pointer hover:scale-105 transition-transform"
            title="Open Private Office Chat"
          >
            <MessageSquare className="w-6 h-6" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* Expanded Chat Box Widget */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.9 }}
            className="w-80 md:w-96 h-[500px] bg-[#0E0E0E] border border-white/10 shadow-2xl flex flex-col justify-between overflow-hidden"
          >
            {/* Header bar */}
            <div className="bg-[#121212] border-b border-white/10 p-4 flex items-center justify-between">
              <div className="flex items-center gap-2 text-left">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse"></div>
                <div>
                  <span className="text-white text-xs font-semibold block uppercase tracking-widest">
                    Reality Private Liaison
                  </span>
                  <span className="text-gray-500 text-[8px] uppercase tracking-widest font-mono">
                    Secure Encrypted Line
                  </span>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="text-gray-400 hover:text-white cursor-pointer p-1"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Message Thread body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-black/40">
              {messages.map((msg, idx) => {
                const isBot = msg.sender === 'bot';
                return (
                  <div
                    key={idx}
                    className={`flex gap-2.5 max-w-[85%] text-left ${
                      isBot ? 'mr-auto' : 'ml-auto flex-row-reverse'
                    }`}
                  >
                    {isBot && (
                      <Bot className="w-4.5 h-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
                    )}
                    <div>
                      <div
                        className={`p-3 text-xs leading-relaxed rounded-xs ${
                          isBot
                            ? 'bg-[#161616] border border-white/5 text-gray-300'
                            : 'bg-[#D4AF37] text-black font-medium'
                        }`}
                      >
                        {msg.text}
                      </div>
                      <span className="text-[8px] font-mono text-gray-500 block mt-1 text-right">
                        {msg.time}
                      </span>
                    </div>
                  </div>
                );
              })}

              {isTyping && (
                <div className="flex gap-2.5 max-w-[85%] mr-auto text-left">
                  <Bot className="w-4.5 h-4.5 text-[#D4AF37] shrink-0 mt-0.5" />
                  <div className="bg-[#161616] border border-white/5 p-3 text-xs text-gray-500 flex items-center gap-1">
                    <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce"></span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce delay-100"></span>
                    <span className="w-1 h-1 bg-gray-500 rounded-full animate-bounce delay-200"></span>
                    <span>Liaison is typing...</span>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestions list */}
            {messages.length === 1 && (
              <div className="px-4 py-2 flex flex-col gap-1.5 border-t border-white/5 text-left">
                {suggestions.map((s, idx) => (
                  <button
                    key={idx}
                    onClick={() => handleSendMessage(s)}
                    className="w-full text-left p-2.5 bg-white/5 border border-white/5 hover:border-[#D4AF37] hover:bg-white/10 text-[10px] text-gray-300 transition-all uppercase tracking-widest cursor-pointer"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            {/* Form input bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage(inputText);
              }}
              className="bg-[#121212] border-t border-white/10 p-3 flex gap-2"
            >
              <input
                type="text"
                placeholder="Transcribe secure message..."
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                className="flex-1 px-3 py-2 bg-white/5 border border-white/10 text-xs text-white focus:outline-none focus:border-[#D4AF37] placeholder-white/20"
              />
              <button
                type="submit"
                className="p-2 bg-[#D4AF37] text-black hover:bg-[#bfa032] transition-colors cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
