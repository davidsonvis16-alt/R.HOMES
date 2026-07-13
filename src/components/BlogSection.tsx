import { useState } from 'react';
import { ChevronRight, Calendar, User, Clock, X } from 'lucide-react';
import { BlogPost } from '../types';

interface BlogSectionProps {
  posts: BlogPost[];
  darkMode: boolean;
}

export default function BlogSection({ posts, darkMode }: BlogSectionProps) {
  const [activePost, setActivePost] = useState<BlogPost | null>(null);

  return (
    <section className={`py-24 px-6 ${darkMode ? 'bg-[#0E0E0E]' : 'bg-white'}`}>
      <div className="max-w-7xl mx-auto">
        {/* Title */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="text-left">
            <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
              Reality Homes Magazine
            </span>
            <h2 className="font-serif text-4xl md:text-5xl font-light tracking-tight text-shadow">
              Luxury Editorial Journal
            </h2>
          </div>

          <p className="text-xs text-gray-400 font-light tracking-widest uppercase">
            Curated Architectural Design trends • Volume 04
          </p>
        </div>

        {/* Magazine Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {posts.map((post) => (
            <article
              key={post.id}
              onClick={() => setActivePost(post)}
              className="flex flex-col h-full overflow-hidden border border-white/5 bg-black/20 hover:border-white/15 cursor-pointer group transition-all duration-300"
            >
              {/* Image with zoom effect */}
              <div className="aspect-[16/10] overflow-hidden relative">
                <img
                  src={post.image}
                  alt={post.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />
                <div className="absolute top-4 left-4 bg-black/60 px-2.5 py-1 text-[8px] font-bold uppercase tracking-widest text-[#D4AF37] border border-white/10">
                  {post.category}
                </div>
              </div>

              {/* Text content */}
              <div className="p-6 flex-1 flex flex-col justify-between text-left">
                <div>
                  {/* Meta stats */}
                  <div className="flex items-center gap-4 text-[9px] text-gray-500 uppercase tracking-widest mb-4 font-mono">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-[#D4AF37]" />
                      {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#D4AF37]" />
                      {post.readTime}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-serif text-lg font-light text-white leading-snug mb-3 group-hover:text-[#D4AF37] transition-colors">
                    {post.title}
                  </h3>

                  {/* Excerpt */}
                  <p className="text-xs text-gray-400 font-light leading-relaxed mb-6 line-clamp-2">
                    {post.excerpt}
                  </p>
                </div>

                {/* Read CTA */}
                <div className="flex items-center gap-1 text-[#D4AF37] text-[10px] uppercase tracking-widest font-semibold border-t border-white/5 pt-4">
                  <span>Peruse Article</span>
                  <ChevronRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Full Editorial Lightbox */}
      {activePost && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-md p-4 overflow-y-auto">
          <div className="relative w-full max-w-2xl bg-[#0F0F0F] border border-white/10 shadow-2xl p-6 md:p-10 my-8">
            <button
              onClick={() => setActivePost(null)}
              className="absolute top-6 right-6 text-gray-400 hover:text-white flex items-center gap-1 cursor-pointer text-[10px] uppercase tracking-widest font-mono"
            >
              <X className="w-4 h-4" /> Close Article
            </button>

            <article className="text-left">
              {/* Category */}
              <span className="px-3 py-1 bg-[#D4AF37]/10 text-[#D4AF37] text-[9px] font-bold uppercase tracking-widest border border-[#D4AF37]/20">
                {activePost.category}
              </span>

              {/* Title */}
              <h2 className="font-serif text-3xl md:text-4xl font-light text-white mt-6 mb-4 leading-tight">
                {activePost.title}
              </h2>

              {/* Meta information */}
              <div className="flex items-center gap-6 text-[10px] text-gray-400 uppercase tracking-widest mb-8 pb-4 border-b border-white/5 font-mono">
                <span className="flex items-center gap-1">
                  <User className="w-3.5 h-3.5 text-[#D4AF37]" />
                  Written by {activePost.author}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {activePost.date}
                </span>
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-[#D4AF37]" />
                  {activePost.readTime}
                </span>
              </div>

              {/* Full Featured Image */}
              <img
                src={activePost.image}
                alt={activePost.title}
                className="w-full aspect-[16/9] object-cover border border-white/5 mb-8"
                referrerPolicy="no-referrer"
              />

              {/* Content body */}
              <p className="text-white/90 text-sm md:text-base leading-relaxed font-light mb-6">
                {activePost.content}
              </p>
              <p className="text-gray-400 text-xs md:text-sm leading-relaxed font-light">
                As properties become larger and clients seek higher levels of isolation, designers are forced to implement structural solutions that address acoustic pollution. In 2026, we see a rise in architectural multi-layer insulation systems and micro-slotted acoustic timbers that absorb sound rather than reflecting it. This allows homeowners to enjoy complete structural serenity even in high-density areas.
              </p>
            </article>
          </div>
        </div>
      )}
    </section>
  );
}
