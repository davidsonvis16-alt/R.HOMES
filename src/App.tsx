import { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import FeaturedProperties from './components/FeaturedProperties';
import LuxuryShowcase from './components/LuxuryShowcase';
import InteractiveMap from './components/InteractiveMap';
import AiRecommendation from './components/AiRecommendation';
import AgentsSection from './components/AgentsSection';
import Testimonials from './components/Testimonials';
import BlogSection from './components/BlogSection';
import ContactSection from './components/ContactSection';
import LiveChat from './components/LiveChat';
import Footer from './components/Footer';
import PropertyDetails from './components/PropertyDetails';
import { properties, agents, testimonials, blogPosts } from './data/properties';
import { Property } from './types';
import { Compass, Sparkles, Phone, Mail, Award, MapPin, X, Heart, Layers, ArrowRight } from 'lucide-react';
import { formatPrice } from './components/FeaturedProperties';
import { motion, AnimatePresence } from 'motion/react';
import { logoBase64 } from './assets/logo';

export default function App() {
  // Navigation & Page State
  const [activePage, setActivePage] = useState<string>('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);

  // Global Lists States
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [comparedIds, setComparedIds] = useState<string[]>([]);

  // Search filter options from Hero
  const [searchQuery, setSearchQuery] = useState('');
  const [searchType, setSearchType] = useState('all');
  const [searchStatus, setSearchStatus] = useState('all');
  const [searchPriceRange, setSearchPriceRange] = useState('all');
  const [searchBeds, setSearchBeds] = useState('all');
  const [searchBaths, setSearchBaths] = useState('all');

  // Theme support (Default to light white style matching modern luxury design)
  const [darkMode, setDarkMode] = useState<boolean>(false);

  // Preloader / Initial Site Loading State
  const [isPreloaderActive, setIsPreloaderActive] = useState<boolean>(true);
  const [loadingProgress, setLoadingProgress] = useState<number>(0);

  // Scroll Progress indicator state
  const [scrollProgress, setScrollProgress] = useState<number>(0);

  // Mouse Glow coordinate state
  const [mouseCoordinates, setMouseCoordinates] = useState({ x: -200, y: -200 });

  // Initialize and load saved lists
  useEffect(() => {
    const savedWishlist = localStorage.getItem('reality_wishlist');
    if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

    const savedCompare = localStorage.getItem('reality_compare');
    if (savedCompare) setComparedIds(JSON.parse(savedCompare));

    // Handle initial routing based on URL Hash
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash) {
        const pageId = hash.replace('#/', '').replace('#', '');
        if (pageId.startsWith('property/')) {
          const id = pageId.split('/')[1];
          const found = properties.find(p => p.id === id);
          if (found) {
            setSelectedProperty(found);
            return;
          }
        }
        setSelectedPageId(pageId);
      } else {
        setSelectedPageId('home');
      }
    };

    window.addEventListener('hashchange', handleHashChange);
    handleHashChange(); // Trigger on initial load

    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  // Preloader progress bar ticker
  useEffect(() => {
    const interval = setInterval(() => {
      setLoadingProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setIsPreloaderActive(false), 300);
          return 100;
        }
        return prev + Math.floor(Math.random() * 20) + 10;
      });
    }, 180);
    return () => clearInterval(interval);
  }, []);

  // Track window scroll progress for premium progress bar at top of layout
  useEffect(() => {
    const handleScroll = () => {
      const totalScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (totalScroll > 0) {
        setScrollProgress((window.pageYOffset / totalScroll) * 100);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Mouse Glow Coordinate tracker
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMouseCoordinates({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Luxury page transition states
  const [isTransitioning, setIsTransitioning] = useState<boolean>(false);
  const [transitionProgress, setTransitionProgress] = useState<number>(0);
  const [transitionImg, setTransitionImg] = useState<string>('');
  const [transitionLabel, setTransitionLabel] = useState<string>('');

  const triggerTransition = (targetPageId: string, onComplete: () => void) => {
    // Determine a relevant image from actual listings
    let img = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200'; // Default
    let label = 'ESTABLISHING LIAISON...';

    const cleanId = targetPageId.toLowerCase();

    if (cleanId === 'home') {
      img = 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200';
      label = 'RETURNING TO PRIVATE OFFICE...';
    } else if (cleanId === 'buy') {
      const buyProps = properties.filter(p => p.status === 'buy');
      if (buyProps.length > 0) {
        img = buyProps[Math.floor(Math.random() * buyProps.length)].image;
      }
      label = 'DECODING ACQUISITIONS REGISTRY...';
    } else if (cleanId === 'rent') {
      const rentProps = properties.filter(p => p.status === 'rent');
      if (rentProps.length > 0) {
        img = rentProps[Math.floor(Math.random() * rentProps.length)].image;
      }
      label = 'RETRIEVING LEASING DOSSIERS...';
    } else if (cleanId === 'luxury') {
      const luxProps = properties.filter(p => p.luxury);
      if (luxProps.length > 0) {
        img = luxProps[Math.floor(Math.random() * luxProps.length)].image;
      }
      label = 'UNLOCKING THE PRIVATE RESERVE...';
    } else if (cleanId === 'commercial') {
      const commProps = properties.filter(p => p.type === 'commercial');
      if (commProps.length > 0) {
        img = commProps[Math.floor(Math.random() * commProps.length)].image;
      }
      label = 'LOADING SYNDICATED CORPORATE HOLDINGS...';
    } else if (cleanId === 'developments') {
      const devProps = properties.filter(p => p.yearBuilt >= 2024);
      if (devProps.length > 0) {
        img = devProps[Math.floor(Math.random() * devProps.length)].image;
      }
      label = 'RENDERING ARCHITECTURAL BLUEPRINTS...';
    } else if (cleanId === 'agents') {
      img = agents[0]?.image || img;
      label = 'CONNECTING TO EXECUTIVE SYNDICATE...';
    } else if (cleanId === 'about') {
      img = 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200';
      label = 'RETRIEVING CORPORATE CHRONICLE...';
    } else if (cleanId === 'contact') {
      img = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200';
      label = 'ESTABLISHING SECURE PORT...';
    } else if (cleanId === 'blog') {
      img = 'https://images.unsplash.com/photo-1513542789411-b6a5d4f31634?auto=format&fit=crop&q=80&w=1200';
      label = 'PULLING EDITORIAL INSIGHTS...';
    } else if (cleanId === 'wishlist') {
      img = 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200';
      label = 'SYNCING PRIVATE PORTFOLIO...';
    } else if (cleanId === 'compare') {
      img = 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200';
      label = 'COMPILING MATRIX PARAMETERS...';
    } else {
      // It's a property ID!
      const prop = properties.find(p => p.id === targetPageId);
      if (prop) {
        img = prop.image;
        label = `OPENING DOSSIER: ${prop.title.toUpperCase()}`;
      }
    }

    setTransitionImg(img);
    setTransitionLabel(label);
    setTransitionProgress(0);
    setIsTransitioning(true);

    let progress = 0;
    const interval = setInterval(() => {
      progress += Math.floor(Math.random() * 12) + 8;
      if (progress >= 100) {
        progress = 100;
        setTransitionProgress(100);
        clearInterval(interval);
        setTimeout(() => {
          onComplete();
          setIsTransitioning(false);
        }, 300);
      } else {
        setTransitionProgress(progress);
      }
    }, 80);
  };

  const setSelectedPageId = (pageId: string) => {
    if (activePage === pageId && !selectedProperty) return; // Guard redundant transition
    triggerTransition(pageId, () => {
      setActivePage(pageId);
      setSelectedProperty(null);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.location.hash = pageId === 'home' ? '' : `#/${pageId}`;
    });
  };

  const handleSelectProperty = (property: Property) => {
    if (selectedProperty?.id === property.id) return; // Guard redundant transition
    triggerTransition(property.id, () => {
      setSelectedProperty(property);
      window.scrollTo({ top: 0, behavior: 'smooth' });
      window.location.hash = `#/${property.id}`;
    });
  };

  const handleToggleWishlist = (id: string) => {
    setWishlist((prev) => {
      const updated = prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id];
      localStorage.setItem('reality_wishlist', JSON.stringify(updated));
      return updated;
    });
  };

  const handleToggleCompare = (id: string) => {
    setComparedIds((prev) => {
      if (prev.includes(id)) {
        const updated = prev.filter((i) => i !== id);
        localStorage.setItem('reality_compare', JSON.stringify(updated));
        return updated;
      }
      if (prev.length >= 3) {
        alert('You can compare a maximum of 3 luxury properties simultaneously.');
        return prev;
      }
      const updated = [...prev, id];
      localStorage.setItem('reality_compare', JSON.stringify(updated));
      return updated;
    });
  };

  const handleScheduleViewing = (property: Property) => {
    setActivePage('contact');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Filter properties based on active view category
  const getFilteredProperties = () => {
    let list = properties;

    // Filter by route page types
    if (activePage === 'buy') {
      list = list.filter((p) => p.status === 'buy');
    } else if (activePage === 'rent') {
      list = list.filter((p) => p.status === 'rent');
    } else if (activePage === 'luxury') {
      list = list.filter((p) => p.luxury);
    } else if (activePage === 'commercial') {
      list = list.filter((p) => p.type === 'commercial');
    } else if (activePage === 'developments') {
      // Show properties tagged newer or newer built
      list = list.filter((p) => p.yearBuilt >= 2024);
    }

    // Filter by search parameters from Hero search form
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.city.toLowerCase().includes(q) ||
          p.location.toLowerCase().includes(q) ||
          p.type.toLowerCase().includes(q)
      );
    }
    if (searchType !== 'all') {
      list = list.filter((p) => p.type === searchType);
    }
    if (searchStatus !== 'all') {
      list = list.filter((p) => p.status === searchStatus);
    }
    if (searchBeds !== 'all') {
      list = list.filter((p) => p.bedrooms >= parseInt(searchBeds));
    }
    if (searchBaths !== 'all') {
      list = list.filter((p) => p.bathrooms >= parseInt(searchBaths));
    }
    if (searchPriceRange !== 'all') {
      if (searchPriceRange === '30M+') {
        list = list.filter((p) => p.price >= 30000000);
      } else if (searchPriceRange === '15M-30M') {
        list = list.filter((p) => p.price >= 15000000 && p.price < 30000000);
      } else if (searchPriceRange === '5M-15M') {
        list = list.filter((p) => p.price >= 5000000 && p.price < 15000000);
      } else if (searchPriceRange === '0-5M') {
        list = list.filter((p) => p.price < 5000000);
      } else if (searchPriceRange === '50K+') {
        list = list.filter((p) => p.price >= 50000);
      } else if (searchPriceRange === '30K-50K') {
        list = list.filter((p) => p.price >= 30000 && p.price < 50000);
      } else if (searchPriceRange === '15K-30K') {
        list = list.filter((p) => p.price >= 15000 && p.price < 30000);
      } else if (searchPriceRange === '0-15K') {
        list = list.filter((p) => p.price < 15000);
      }
    }

    return list;
  };

  const handlePerformSearch = (filters: {
    status: 'buy' | 'rent';
    location: string;
    propertyType: string;
    priceRange: string;
    beds: string;
    baths: string;
  }) => {
    setSearchQuery(filters.location);
    setSearchType(filters.propertyType);
    setSearchStatus(filters.status);
    setSearchPriceRange(filters.priceRange);
    setSearchBeds(filters.beds);
    setSearchBaths(filters.baths);
    // Redirect to list page
    setActivePage(filters.status);
    window.scrollTo({ top: window.innerHeight * 0.85, behavior: 'smooth' });
  };

  const currentPropertiesList = getFilteredProperties();

  // Render Page Content based on router state
  const renderPageContent = () => {
    // If a property details page is open, override the current view state
    if (selectedProperty) {
      const assignedAgent = agents[properties.indexOf(selectedProperty) % agents.length] || agents[0];
      const similarProps = properties
        .filter((p) => p.id !== selectedProperty.id && p.type === selectedProperty.type)
        .slice(0, 3);

      return (
        <PropertyDetails
          property={selectedProperty}
          agent={assignedAgent}
          similarProperties={similarProps}
          onBack={() => {
            setSelectedProperty(null);
            window.location.hash = `#/${activePage}`;
          }}
          onSelectProperty={handleSelectProperty}
          wishlist={wishlist}
          onToggleWishlist={handleToggleWishlist}
          comparedIds={comparedIds}
          onToggleCompare={handleToggleCompare}
          darkMode={darkMode}
        />
      );
    }

    switch (activePage) {
      case 'home':
        return (
          <>
            <Hero onSearch={handlePerformSearch} properties={properties} darkMode={darkMode} />
            <FeaturedProperties
              properties={properties.slice(0, 6)}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              comparedIds={comparedIds}
              onToggleCompare={handleToggleCompare}
              onSelectProperty={handleSelectProperty}
              onScheduleViewing={handleScheduleViewing}
              darkMode={darkMode}
            />
            <LuxuryShowcase
              properties={properties}
              onSelectProperty={handleSelectProperty}
              darkMode={darkMode}
            />
            <AiRecommendation
              properties={properties}
              onSelectProperty={handleSelectProperty}
              darkMode={darkMode}
            />
            <InteractiveMap
              properties={properties}
              onSelectProperty={handleSelectProperty}
              darkMode={darkMode}
            />
            <AgentsSection agents={agents} darkMode={darkMode} />
            <Testimonials testimonials={testimonials} darkMode={darkMode} />
            <BlogSection posts={blogPosts} darkMode={darkMode} />
            <ContactSection darkMode={darkMode} />
          </>
        );

      case 'buy':
      case 'rent':
      case 'luxury':
      case 'commercial':
      case 'developments':
        const pageTitles: Record<string, { subtitle: string; main: string; desc: string }> = {
          buy: {
            subtitle: 'Investment Opportunities',
            main: 'Estates Available For Purchase',
            desc: 'Acquire state-of-the-art modernist architecture, oceanfront penthouses, and private estates globally.'
          },
          rent: {
            subtitle: 'Leasing Portfolio',
            main: 'Ultra-Prime Rentals',
            desc: 'Secure long-term leases on bespoke, fully-staffed villas and elite architectural heritage retreats.'
          },
          luxury: {
            subtitle: 'The Private Reserve',
            main: 'Ultra-Luxury Estates',
            desc: 'Discrete listings from our ultra-high-net-worth portfolio, selected purely for structural and location prestige.'
          },
          commercial: {
            subtitle: 'Institutional Assets',
            main: 'Commercial Real Estate',
            desc: 'Syndicated corporate buildings, luxury retail flagships, and prime hospitality assets.'
          },
          developments: {
            subtitle: 'Inception Series',
            main: 'New Architectural Developments',
            desc: 'Under-construction masterworks and brand new architectural masterpieces built in 2025 and 2026.'
          }
        };

        const activeTitle = pageTitles[activePage] || {
          subtitle: 'Acquisitions Portfolio',
          main: 'Exclusive Estates List',
          desc: 'Peruse our comprehensive portfolio of modernist villas, penthouses, and heritage mansions.'
        };

        return (
          <div className="py-24 px-6 max-w-7xl mx-auto">
            {/* Page Header */}
            <div className="text-center mb-16 pt-10">
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
                {activeTitle.subtitle}
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight mb-4">
                {activeTitle.main}
              </h1>
              <p className="text-sm font-light text-gray-400 max-w-xl mx-auto leading-relaxed">
                {activeTitle.desc}
              </p>

              {/* Reset Search Parameters button if filtered */}
              {(searchQuery || searchType !== 'all') && (
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSearchType('all');
                    setSearchStatus('all');
                  }}
                  className="mt-6 px-6 py-2.5 border border-[#D4AF37] text-[#D4AF37] text-xs font-semibold uppercase tracking-widest hover:bg-[#D4AF37] hover:text-black transition-colors rounded-full"
                >
                  Clear Active Search Filters
                </button>
              )}
            </div>

            {/* List Results Grid */}
            <FeaturedProperties
              properties={currentPropertiesList}
              wishlist={wishlist}
              onToggleWishlist={handleToggleWishlist}
              comparedIds={comparedIds}
              onToggleCompare={handleToggleCompare}
              onSelectProperty={handleSelectProperty}
              onScheduleViewing={handleScheduleViewing}
              darkMode={darkMode}
            />
          </div>
        );

      case 'agents':
        return <AgentsSection agents={agents} darkMode={darkMode} />;

      case 'about':
        return (
          <div className="py-24 px-6 max-w-5xl mx-auto pt-32 text-left space-y-16">
            <div>
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
                Corporate Biography
              </span>
              <h1 className="font-serif text-4xl md:text-6xl font-light text-white tracking-tight mb-8">
                The Ethos of Reality Homes
              </h1>
              <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed mb-6">
                Established as a bespoke syndication of elite international brokers, Reality Homes manages the acquisitions and asset disposal files of the world’s most prominent families, entrepreneurs, and institutional funds. We operate with absolute discretion, ensuring a seamless transaction process for multi-million dollar residential and commercial masterworks.
              </p>
              <p className="text-sm md:text-base text-gray-300 font-light leading-relaxed">
                Our core specialty lies at the intersection of avant-garde architecture and premium locations—from the clifftops of Malibu and ocean corridors of Miami Bay, to the heritage estates of Beverly Hills. Every property we represent undergoes rigorous title deed and design validation, carrying the signature Reality guarantee of structural and legal prestige.
              </p>
            </div>

            {/* Graphic bento grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="border border-white/10 p-6 bg-[#0E0E0E]">
                <Award className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h4 className="font-serif text-lg text-white mb-2">$4.2B+ Settled</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Consolidated historical transaction volume settled securely across major global metropolitan centers.
                </p>
              </div>
              <div className="border border-white/10 p-6 bg-[#0E0E0E]">
                <Compass className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h4 className="font-serif text-lg text-white mb-2">Discrete Off-Market</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Over 40% of our ultra-prime asset list is kept off public feeds, available exclusively via Private Office advisory.
                </p>
              </div>
              <div className="border border-white/10 p-6 bg-[#0E0E0E]">
                <Sparkles className="w-8 h-8 text-[#D4AF37] mb-4" />
                <h4 className="font-serif text-lg text-white mb-2">Gemini AI Synergy</h4>
                <p className="text-xs text-gray-400 font-light leading-relaxed">
                  Leveraging localized AI models to match high-net-worth tastes with perfect spatial and structural alignments.
                </p>
              </div>
            </div>

            {/* Press/Partner accolades block */}
            <div className="border-t border-white/10 pt-12">
              <h4 className="font-serif text-xl font-medium text-white mb-6">Executive Advisory Guild</h4>
              <p className="text-xs text-gray-400 leading-relaxed font-light mb-8 max-w-xl">
                We work in direct coordination with leading global financial institutions, wealth managers, family offices, and legal syndicates. Our advisory partners maintain complete operational alignment to ensure seamless closing processes.
              </p>
              <div className="flex flex-wrap gap-4">
                {['Sotheby\'s Preferred', 'Christie\'s International', 'Savills Global Partner', 'Knight Frank Circle'].map((p, i) => (
                  <span key={i} className="px-4 py-2 bg-white/5 border border-white/5 text-[10px] uppercase font-bold text-[#D4AF37] tracking-widest font-mono rounded-full">
                    {p}
                  </span>
                ))}
              </div>
            </div>
          </div>
        );

      case 'blog':
        return <BlogSection posts={blogPosts} darkMode={darkMode} />;

      case 'contact':
        return <ContactSection darkMode={darkMode} />;

      case 'wishlist':
        const wishlistedProperties = properties.filter((p) => wishlist.includes(p.id));

        return (
          <div className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16 pt-10">
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
                Your Private Folio
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight mb-4">
                Saved Luxury Assets ({wishlistedProperties.length})
              </h1>
              <p className="text-sm font-light text-gray-400 max-w-xl mx-auto leading-relaxed">
                Review and manage your curated wishlist. Click any asset card to view complete spatial specs and advisors.
              </p>
            </div>

            {wishlistedProperties.length === 0 ? (
              <div className="border border-dashed border-white/10 py-24 text-center glass rounded-lg max-w-md mx-auto">
                <Heart className="w-10 h-10 text-gray-500 mx-auto mb-4 animate-pulse" />
                <h4 className="font-serif text-lg text-white mb-2">Folio Empty</h4>
                <p className="text-xs text-gray-400 font-light max-w-xs mx-auto mb-6">
                  Navigate our Private Portfolio and click the heart icon on listings to populate your secure list.
                </p>
                <button
                  onClick={() => setSelectedPageId('buy')}
                  className="px-8 py-3.5 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest hover:bg-[#bfa032] transition-all rounded-full hover:scale-105 active:scale-95 duration-200 cursor-pointer"
                >
                  Explore Estates
                </button>
              </div>
            ) : (
              <FeaturedProperties
                properties={wishlistedProperties}
                wishlist={wishlist}
                onToggleWishlist={handleToggleWishlist}
                comparedIds={comparedIds}
                onToggleCompare={handleToggleCompare}
                onSelectProperty={handleSelectProperty}
                onScheduleViewing={handleScheduleViewing}
                darkMode={darkMode}
              />
            )}
          </div>
        );

      case 'compare':
        const comparedProperties = properties.filter((p) => comparedIds.includes(p.id));

        return (
          <div className="py-24 px-6 max-w-7xl mx-auto">
            <div className="text-center mb-16 pt-10">
              <span className="text-[#D4AF37] text-xs font-semibold uppercase tracking-[0.3em] mb-4 block">
                Matrix Analysis
              </span>
              <h1 className="font-serif text-4xl md:text-5xl font-light text-white tracking-tight mb-4">
                Property Comparison Matrix
              </h1>
              <p className="text-sm font-light text-gray-400 max-w-xl mx-auto leading-relaxed">
                Analyze and compare the physical specifications, metrics, and locations of up to 3 selected estates.
              </p>
            </div>

            {comparedProperties.length === 0 ? (
              <div className="border border-dashed border-white/10 py-24 text-center glass rounded-lg max-w-md mx-auto">
                <Layers className="w-10 h-10 text-gray-500 mx-auto mb-4 animate-pulse" />
                <h4 className="font-serif text-lg text-white mb-2">No Properties Selected</h4>
                <p className="text-xs text-gray-400 font-light max-w-xs mx-auto mb-6">
                  Select the layers icon on any property card to compare assets side-by-side.
                </p>
                <button
                  onClick={() => setSelectedPageId('buy')}
                  className="px-8 py-3.5 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest hover:bg-[#bfa032] transition-all rounded-full hover:scale-105 active:scale-95 duration-200 cursor-pointer"
                >
                  Explore Estates
                </button>
              </div>
            ) : (
              /* Table-based Matrix layout */
              <div className="overflow-x-auto border border-white/10 bg-[#0E0E0E]">
                <table className="w-full text-left border-collapse min-w-[700px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/3">
                      <th className="p-6 text-[10px] uppercase tracking-widest text-gray-400 font-semibold w-1/4">
                        Asset Specifications
                      </th>
                      {comparedProperties.map((p) => (
                        <th key={p.id} className="p-6 w-1/4 relative">
                          <button
                            onClick={() => handleToggleCompare(p.id)}
                            className="absolute top-4 right-4 text-gray-500 hover:text-white cursor-pointer"
                            title="Remove"
                          >
                            <X className="w-4 h-4" />
                          </button>
                          <img
                            src={p.image}
                            alt={p.title}
                            className="w-full aspect-[16/10] object-cover mb-4 border border-white/5"
                          />
                          <span className="text-[#D4AF37] text-[10px] uppercase font-bold tracking-widest">{p.city}</span>
                          <h4 className="font-serif text-base text-white mt-1 leading-tight">{p.title}</h4>
                        </th>
                      ))}
                      {/* Fill empty slots */}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, idx) => (
                        <th key={`empty-th-${idx}`} className="p-6 w-1/4 text-center border-l border-white/5">
                          <div className="flex flex-col items-center justify-center py-12 text-gray-600">
                            <Layers className="w-6 h-6 mb-2 opacity-30" />
                            <span className="text-[10px] uppercase tracking-widest">Empty slot</span>
                          </div>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5 text-xs text-gray-300 font-light">
                    {/* Price */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Acquisition Cost</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6 text-[#D4AF37] font-serif text-lg font-bold">
                          {formatPrice(p.price, p.status)}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Status */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Acquisition Type</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6 uppercase tracking-widest font-bold">
                          For {p.status}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Size */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Interior Area</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6 font-serif text-sm">
                          {p.size.toLocaleString()} Sq.Ft.
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Bedrooms */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Bedrooms (En-Suite)</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6">
                          {p.bedrooms || '—'} Beds
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Bathrooms */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Bathrooms</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6">
                          {p.bathrooms || '—'} Baths
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Built */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Year Commissioned</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6">
                          {p.yearBuilt}
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Amenities list */}
                    <tr>
                      <td className="p-6 font-bold uppercase tracking-wider text-gray-400 bg-white/2">Private Amenities</td>
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6">
                          <div className="flex flex-wrap gap-1">
                            {p.amenities.map((am, idx) => (
                              <span key={idx} className="px-2 py-0.5 bg-white/5 text-[9px] uppercase tracking-wider">
                                {am}
                              </span>
                            ))}
                          </div>
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>

                    {/* Call to Actions */}
                    <tr>
                      <td className="p-6 bg-white/2" />
                      {comparedProperties.map((p) => (
                        <td key={p.id} className="p-6">
                          <button
                            onClick={() => handleSelectProperty(p)}
                            className="w-full py-3 bg-[#D4AF37] text-black font-bold uppercase text-[10px] tracking-widest text-center cursor-pointer block hover:bg-[#bfa032] transition-all rounded-full hover:scale-105 active:scale-95 duration-200"
                          >
                            Acquire Details
                          </button>
                        </td>
                      ))}
                      {Array.from({ length: 3 - comparedProperties.length }).map((_, i) => <td key={i} className="p-6 bg-transparent" />)}
                    </tr>
                  </tbody>
                </table>
              </div>
            )}
          </div>
        );

      default:
        return (
          <div className="py-32 px-6 text-center max-w-md mx-auto">
            <Compass className="w-12 h-12 text-[#D4AF37] mx-auto mb-4 animate-spin" />
            <h2 className="font-serif text-2xl text-white mb-2">Route Uncharted</h2>
            <p className="text-xs text-gray-400 font-light mb-6">
              Our secure server directories can not allocate the requested file address.
            </p>
            <button
              onClick={() => setSelectedPageId('home')}
              className="px-8 py-3.5 bg-[#D4AF37] text-black text-xs font-bold uppercase tracking-widest rounded-full hover:scale-105 active:scale-95 duration-200 transition-all cursor-pointer"
            >
              Return Home
            </button>
          </div>
        );
    }
  };

  return (
    <div className={`relative min-h-screen transition-colors duration-500 font-sans overflow-hidden ${
      darkMode ? 'bg-[#0A0A0A] text-white' : 'bg-white text-gray-900'
    }`}>
      {/* 1. IMMERSIVE LUXURY PRELOADER SCREEN */}
      {isPreloaderActive && (
        <div className={`fixed inset-0 z-100 flex flex-col justify-center items-center p-6 text-center transition-colors duration-500 ${
          darkMode ? 'bg-[#060606] text-white' : 'bg-white text-black'
        }`}>
          <div className="max-w-md space-y-6">
            <div className={`w-24 h-24 p-2 bg-white flex items-center justify-center mx-auto mb-4 scale-110 shadow-2xl border rounded-2xl ${
              darkMode ? 'border-white/10 bg-black/90' : 'border-black/5 bg-white'
            }`}>
              <img src={logoBase64} alt="Reality Homes Logo" className="w-full h-full object-contain" />
            </div>
            <span className="text-[#D4AF37] text-xs font-bold uppercase tracking-[0.5em] block animate-pulse">
              Reality Homes
            </span>
            <span className={`text-xs font-light uppercase tracking-[0.3em] block ${
              darkMode ? 'text-white/60' : 'text-gray-500'
            }`}>
              Private Office Syndicate
            </span>

            {/* Custom progress loading bar */}
            <div className={`w-64 h-[2px] mx-auto overflow-hidden relative ${
              darkMode ? 'bg-white/10' : 'bg-black/10'
            }`}>
              <div
                className="absolute top-0 bottom-0 left-0 bg-[#D4AF37] transition-all duration-300"
                style={{ width: `${loadingProgress}%` }}
              ></div>
            </div>

            <span className={`text-[10px] font-mono block ${
              darkMode ? 'text-gray-500' : 'text-gray-400'
            }`}>
              ESTABLISHING ENCRYPTED LIAISON... {loadingProgress}%
            </span>
          </div>
        </div>
      )}

      {/* 2. PREMIUM MOUSE GLOW BACKGROUND OVERLAY */}
      <div
        className="pointer-events-none fixed -translate-x-1/2 -translate-y-1/2 w-[450px] h-[450px] bg-[#D4AF37]/3 rounded-full blur-[120px] z-40 hidden md:block"
        style={{ left: `${mouseCoordinates.x}px`, top: `${mouseCoordinates.y}px` }}
      />

      {/* 3. SCROLL PROGRESS VIEWPORT INDICATOR */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#D4AF37]/10 z-99">
        <div
          className="h-full bg-gradient-to-r from-[#D4AF37] to-[#fce49c] transition-all duration-100"
          style={{ width: `${scrollProgress}%` }}
        ></div>
      </div>

      {/* Navbar header */}
      <Navbar
        wishlistCount={wishlist.length}
        comparedCount={comparedIds.length}
        activePage={activePage}
        setActivePage={setSelectedPageId}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
        onOpenCompare={() => setSelectedPageId('compare')}
      />

      {/* Page Content renderer */}
      <main className="relative z-10 min-h-[70vh]">
        {renderPageContent()}
      </main>

      {/* Floating Property Comparison Bar */}
      {comparedIds.length > 0 && activePage !== 'compare' && (
        <div className="fixed bottom-6 left-6 z-50 bg-[#0E0E0E] border border-[#D4AF37]/30 px-6 py-4 shadow-2xl flex items-center gap-6 backdrop-blur-md">
          <div className="text-left">
            <span className="text-[#D4AF37] text-[9px] uppercase tracking-widest font-mono">Matrix Sync</span>
            <span className="text-white text-xs font-bold block mt-0.5">
              {comparedIds.length} properties staged
            </span>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => setSelectedPageId('compare')}
              className="px-4 py-2 bg-[#D4AF37] hover:bg-[#bfa032] text-black text-[10px] uppercase tracking-widest font-bold transition-all flex items-center gap-1.5"
            >
              <Layers className="w-3.5 h-3.5" />
              Compare Now
            </button>
            <button
              onClick={() => {
                setComparedIds([]);
                localStorage.removeItem('reality_compare');
              }}
              className="p-2 border border-white/10 hover:border-white/20 text-gray-400 hover:text-white transition-colors"
              title="Clear staging"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Float live consultation chat bot */}
      <LiveChat />

      {/* 4. IMMERSIVE LUXURY PAGE TRANSITION SCREEN WITH GLASS-LIKE VISUALS */}
      <AnimatePresence>
        {isTransitioning && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-[9999] flex flex-col justify-center items-center p-6 text-center"
          >
            {/* Animated Background Image with high-end glass blur effect */}
            <div className="absolute inset-0 z-0 overflow-hidden">
              <motion.img
                initial={{ scale: 1.15 }}
                animate={{ scale: 1.05 }}
                exit={{ scale: 1.2 }}
                transition={{ duration: 2.5, ease: 'easeOut' }}
                src={transitionImg}
                alt="Transition Background"
                className="w-full h-full object-cover filter blur-[24px] opacity-70 dark:opacity-45"
                referrerPolicy="no-referrer"
              />
              {/* Elegant frosted glass-like gradient overlays */}
              <div className={`absolute inset-0 transition-colors duration-500 ${
                darkMode 
                  ? 'bg-[#060606]/80 via-[#060606]/90 to-[#060606]/95' 
                  : 'bg-white/80 via-white/90 to-[#FCFAF8]/95'
              }`}></div>
            </div>

            {/* Centered Glassmorphic Card Container */}
            <motion.div
              initial={{ opacity: 0, y: 20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className={`max-w-md w-full p-8 md:p-10 relative z-10 border rounded-3xl shadow-[0_30px_70px_-15px_rgba(0,0,0,0.15)] flex flex-col items-center justify-center backdrop-blur-2xl ${
                darkMode
                  ? 'bg-black/50 border-white/10 shadow-black/90'
                  : 'bg-white/50 border-white/60 shadow-gray-200'
              }`}
            >
              {/* Sparkles glow effect inside card */}
              <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#D4AF37]/15 rounded-full blur-3xl pointer-events-none" />

              {/* Floating physical Glass Slide / Image Card */}
              <div className={`relative mb-6 w-56 aspect-[16/10] overflow-hidden border rounded-2xl shadow-2xl transition-all duration-300 hover:scale-[1.03] ${
                darkMode ? 'border-white/25 shadow-black/50' : 'border-white/50 shadow-gray-300'
              }`}>
                <img
                  src={transitionImg}
                  alt="Transition Stage"
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent"></div>
              </div>

              {/* Elegant emblem with premium logo image */}
              <div className={`w-14 h-14 p-1.5 rounded-full flex items-center justify-center mb-4 shadow-xl border ${
                darkMode ? 'bg-white/90 border-white/10' : 'bg-white/95 border-black/5'
              }`}>
                <img src={logoBase64} alt="Reality Homes" className="w-full h-full object-contain" />
              </div>
              
              <span className="text-[#D4AF37] text-[10px] font-bold uppercase tracking-[0.4em] block font-mono mb-2">
                REALITY HOMES
              </span>
              <h2 className={`text-xs font-serif font-light uppercase tracking-[0.2em] block max-w-xs mx-auto min-h-[2.5rem] flex items-center justify-center leading-relaxed text-center ${
                darkMode ? 'text-white' : 'text-gray-900'
              }`}>
                {transitionLabel}
              </h2>

              {/* Transition progress bar */}
              <div className={`w-64 h-[2.5px] mx-auto overflow-hidden relative mt-4 rounded-full ${
                darkMode ? 'bg-white/10' : 'bg-black/10'
              }`}>
                <div
                  className="absolute top-0 bottom-0 left-0 bg-[#D4AF37] transition-all duration-150 rounded-full"
                  style={{ width: `${transitionProgress}%` }}
                ></div>
              </div>

              <span className={`text-[9px] font-mono block uppercase tracking-widest mt-3 ${
                darkMode ? 'text-gray-500' : 'text-gray-600'
              }`}>
                Securing Portfolio Link... {transitionProgress}%
              </span>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>


      {/* Global Brand Footer */}
      <Footer setActivePage={setSelectedPageId} darkMode={darkMode} />
    </div>
  );
}
