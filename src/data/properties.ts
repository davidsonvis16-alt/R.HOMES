import { Property, Agent, Testimonial, BlogPost } from '../types';

export const agents: Agent[] = [
  {
    id: 'agent-1',
    name: 'Alexander Sterling',
    role: 'Managing Partner & Luxury Specialist',
    rating: 4.9,
    languages: ['English', 'German', 'French'],
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=600',
    phone: '+1 (310) 555-0190',
    email: 'alexander@realityhomes.com',
    bio: 'With over 15 years in luxury real estate, Alexander has facilitated over $1.2B in transactions across Beverly Hills, Aspen, and St. Tropez.',
    whatsapp: '13105550190'
  },
  {
    id: 'agent-2',
    name: 'Seraphina Vance',
    role: 'Global Estates Advisor',
    rating: 5.0,
    languages: ['English', 'Spanish', 'Italian'],
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=600',
    phone: '+1 (310) 555-0191',
    email: 'seraphina@realityhomes.com',
    bio: 'Seraphina specializes in elite waterfront properties and private island listings, catering to ultra-high-net-worth clients worldwide.',
    whatsapp: '13105550191'
  },
  {
    id: 'agent-3',
    name: 'Marcus Chen',
    role: 'Commercial Portfolio Director',
    rating: 4.8,
    languages: ['English', 'Mandarin', 'Cantonese'],
    image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&q=80&w=600',
    phone: '+1 (310) 555-0192',
    email: 'marcus@realityhomes.com',
    bio: 'Marcus manages our commercial and new development portfolio. His analytical approach guarantees high-yield opportunities for institutional investors.',
    whatsapp: '13105550192'
  },
  {
    id: 'agent-4',
    name: 'Elena Rostova',
    role: 'Architectural Heritage Liaison',
    rating: 4.9,
    languages: ['English', 'Russian', 'Swedish'],
    image: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&q=80&w=600',
    phone: '+1 (310) 555-0193',
    email: 'elena@realityhomes.com',
    bio: 'A former architect, Elena combines structural appreciation with luxury brokering to represent the world\'s most exceptional mid-century and historical mansions.',
    whatsapp: '13105550193'
  }
];

export const properties: Property[] = [
  {
    id: 'prop-1',
    title: 'The Obsidian Cliffside Villa',
    description: 'Perched high on the cliffs of Malibu, The Obsidian is an architectural masterwork offering panoramic views of the Pacific Ocean. Handcrafted from volcanic basalt stone, floor-to-ceiling structural glass, and dark textured steel, this estate includes a 100-foot infinity pool, fully integrated smart climate tech, a professional cinema, and an subterranean car gallery.',
    price: 32500000,
    type: 'villa',
    status: 'buy',
    location: '27400 Pacific Coast Hwy, Malibu',
    city: 'Malibu',
    bedrooms: 6,
    bathrooms: 9,
    size: 14200,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Infinity Pool', 'Subterranean Car Gallery', 'Ocean Frontage', 'Private Cinema', 'Volcanic Stone Fireplace', 'Wine Cellar', 'Wellness Spa', 'Helipad'],
    yearBuilt: 2025,
    featured: true,
    luxury: true,
    rating: 5.0,
    agentId: 'agent-1',
    virtualTourUrl: '#virtual-tour',
    floorPlanUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-luxury-resort-with-swimming-pool-42250-large.mp4',
    lat: 34.0259,
    lng: -118.7798,
    schools: [
      { name: 'Malibu High School', distance: '1.8 miles', rating: 9 },
      { name: 'Our Lady of Malibu School', distance: '2.5 miles', rating: 8 }
    ],
    hospitals: [
      { name: 'Malibu Medical Center', distance: '3.1 miles' },
      { name: 'UCLA Santa Monica Hospital', distance: '12.4 miles' }
    ]
  },
  {
    id: 'prop-2',
    title: 'The Bel Air Grand Sanctuary',
    description: 'An expansive estate nestled in the exclusive gates of Bel Air. This masterpiece features timeless European columns coupled with state-of-the-art minimalist layouts, offering a rare combination of historic grandeur and modern comfort. Includes lush botanical gardens, a private vineyard, an Olympic-size swimming pool, and custom gold-leaf ceilings.',
    price: 48000000,
    type: 'estate',
    status: 'buy',
    location: '10900 Chalon Rd, Bel Air',
    city: 'Bel Air',
    bedrooms: 8,
    bathrooms: 12,
    size: 22000,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Private Vineyard', 'Lush Botanical Gardens', 'Olympic Pool', 'Tennis Court', 'Wine Tasting Room', 'Gold-leaf Detailing', 'Detached Guesthouse', '24/7 Guard Gate'],
    yearBuilt: 2023,
    featured: true,
    luxury: true,
    rating: 4.9,
    agentId: 'agent-2',
    virtualTourUrl: '#virtual-tour',
    floorPlanUrl: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=600',
    videoUrl: 'https://assets.mixkit.co/videos/preview/mixkit-modern-home-interior-44885-large.mp4',
    lat: 34.0833,
    lng: -118.4478,
    schools: [
      { name: 'Bel Air Prep School', distance: '0.9 miles', rating: 10 },
      { name: 'Roscomare Road Elementary School', distance: '2.1 miles', rating: 9 }
    ],
    hospitals: [
      { name: 'Ronald Reagan UCLA Medical Center', distance: '2.8 miles' }
    ]
  },
  {
    id: 'prop-3',
    title: 'Aura Heights Glass Penthouse',
    description: 'Suspended 60 floors above downtown Los Angeles, this high-contrast dual-level penthouse features 360-degree glass walls offering unmatched urban panoramas. Outfitted with customized Italian marble, floating glass staircases, professional Viking chef kitchen, and a master bath retreat with a built-in outdoor plunge pool floating above the city lights.',
    price: 18500000,
    type: 'penthouse',
    status: 'buy',
    location: '700 S Flower St #6002, Downtown LA',
    city: 'Los Angeles',
    bedrooms: 4,
    bathrooms: 5,
    size: 8200,
    image: 'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1464938050520-ef2270bb8ce8?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Floating Plunge Pool', '360° Glass Walls', 'Italian Marble Baths', 'Private Elevator', '24/7 Sky Concierge', 'Valet Parking', 'Automated Smart Blinds', 'Helipad Access'],
    yearBuilt: 2024,
    featured: true,
    luxury: true,
    rating: 4.8,
    agentId: 'agent-3',
    virtualTourUrl: '#virtual-tour',
    lat: 34.0494,
    lng: -118.2589,
    schools: [
      { name: 'Downtown Magnet High School', distance: '1.2 miles', rating: 8 },
      { name: 'Para Los Niños Charter', distance: '1.9 miles', rating: 7 }
    ],
    hospitals: [
      { name: 'Good Samaritan Hospital', distance: '0.8 miles' }
    ]
  },
  {
    id: 'prop-4',
    title: 'The Peninsula Waterfront Retreat',
    description: 'A spectacular waterfront modern home on the elite Florida Keys keys. Showcasing private yacht dockage for vessels up to 130 feet, an expansive teak entertainment deck, customizable professional bar, saltwater lagoon pool, and floor-to-ceiling glass opening completely to merge the indoor air-conditioned living spaces with ocean breezes.',
    price: 24500000,
    type: 'waterfront',
    status: 'buy',
    location: '12 Key Haven Dr, Key West',
    city: 'Key West',
    bedrooms: 5,
    bathrooms: 6,
    size: 9800,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['130ft Yacht Dock', 'Saltwater Lagoon Pool', 'Teak Outdoor Kitchen', 'Private White Sand Beach', 'Coral Stone Bathrooms', 'Kayaking Ramp', 'Smart Yacht Power Hookup'],
    yearBuilt: 2022,
    featured: true,
    luxury: true,
    rating: 4.9,
    agentId: 'agent-2',
    virtualTourUrl: '#virtual-tour',
    lat: 24.5885,
    lng: -81.7454,
    schools: [
      { name: 'Key West High School', distance: '4.2 miles', rating: 8 }
    ],
    hospitals: [
      { name: 'Lower Keys Medical Center', distance: '2.5 miles' }
    ]
  },
  {
    id: 'prop-5',
    title: 'Prism Tech-Forward Commercial Center',
    description: 'An award-winning ultra-modern high-rise commercial center in Silicon Beach. Designed by world-famous architects, this iconic building has been optimized for tech companies and premium corporate offices, featuring high-efficiency LEED platinum energy credentials, integrated high-speed connectivity, automated solar sails, and interactive glass facades.',
    price: 85000000,
    type: 'commercial',
    status: 'buy',
    location: '12200 Millennium Dr, Playa Vista',
    city: 'Los Angeles',
    bedrooms: 0,
    bathrooms: 16,
    size: 45000,
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['LEED Platinum Certified', 'Solar Power Sails', 'High-speed Fiber Core', 'Underground Valet Garage', 'Roof Garden & Lounge', 'Helipad', 'Full Campus Security'],
    yearBuilt: 2024,
    featured: false,
    luxury: false,
    rating: 4.7,
    agentId: 'agent-3',
    lat: 33.9785,
    lng: -118.4201,
    schools: [],
    hospitals: [
      { name: 'Cedars-Sinai Marina del Rey', distance: '3.4 miles' }
    ]
  },
  {
    id: 'prop-6',
    title: 'Elysium Penthouses & Waterfront',
    description: 'An elite pre-construction development offering customized luxury floorplans on the Miami Bay. Merging private elevator vestibules, smart structural acoustics, hand-finished gold moldings, full butler pantries, and infinity sunrise balconies.',
    price: 9200000,
    type: 'development',
    status: 'buy',
    location: '400 Biscayne Blvd, Miami',
    city: 'Miami',
    bedrooms: 3,
    bathrooms: 4,
    size: 5100,
    image: 'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Pre-construction Pricing', 'Biscayne Bay Views', '24/7 Resident Butler', 'Private Elevator', 'Marina Slip Options', 'Rooftop Helipad', 'Wellness Sanctuary'],
    yearBuilt: 2027,
    featured: true,
    luxury: true,
    rating: 4.9,
    agentId: 'agent-2',
    lat: 25.7781,
    lng: -80.1882,
    schools: [
      { name: 'Miami Senior High School', distance: '3.5 miles', rating: 7 }
    ],
    hospitals: [
      { name: 'Jackson Memorial Hospital', distance: '2.8 miles' }
    ]
  },
  {
    id: 'prop-7',
    title: 'The Horizon Beachfront Penthouse',
    description: 'A spectacular, fully furnished modern beachfront residence in Malibu. Enjoy ultimate luxury living with private elevator access, premium Miele appliances, integrated speaker system, high ceilings, and panoramic sunset balconies overlooking Malibu Beach.',
    price: 45000,
    type: 'penthouse',
    status: 'rent',
    location: '22800 Pacific Coast Hwy, Malibu',
    city: 'Malibu',
    bedrooms: 3,
    bathrooms: 4,
    size: 4600,
    image: 'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1512915922686-57c11dde9b6b?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Direct Beach Access', 'Elevator Access', 'Miele Kitchen Suite', 'Outdoor Hot Tub', 'Beach Cabana', '24/7 Guard Service'],
    yearBuilt: 2021,
    featured: false,
    luxury: true,
    rating: 4.8,
    agentId: 'agent-1',
    virtualTourUrl: '#virtual-tour',
    lat: 34.0381,
    lng: -118.6811,
    schools: [
      { name: 'Webster Elementary School', distance: '1.2 miles', rating: 9 }
    ],
    hospitals: [
      { name: 'Santa Monica Urgent Care', distance: '8.4 miles' }
    ]
  },
  {
    id: 'prop-8',
    title: 'One Thousand Museum Ultra-Estate',
    description: 'A futuristic modern masterpiece designed by legendary architects, combining sleek, curvilinear structural curves with high-tech carbon fiber materials. Located high above Miami, featuring a double-height grand salon, private sky lounge, custom glass pool, and customized structural soundproofing.',
    price: 29000000,
    type: 'villa',
    status: 'buy',
    location: '1000 Biscayne Blvd #4801, Miami',
    city: 'Miami',
    bedrooms: 5,
    bathrooms: 7,
    size: 11500,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200',
    gallery: [
      'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&q=80&w=1200',
      'https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200'
    ],
    amenities: ['Curvilinear Architecture', 'Double-height Ceilings', 'Private Sky Lounge', 'Private Helipad', 'Custom Glass Pool', 'Spa & Hamam', '24/7 Concierge Service'],
    yearBuilt: 2024,
    featured: true,
    luxury: true,
    rating: 5.0,
    agentId: 'agent-4',
    virtualTourUrl: '#virtual-tour',
    lat: 25.7845,
    lng: -80.1901,
    schools: [
      { name: 'Downtown Miami Charter School', distance: '0.8 miles', rating: 8 }
    ],
    hospitals: [
      { name: 'Mercy Hospital Miami', distance: '4.2 miles' }
    ]
  }
];

// Let's generate remaining 32 properties dynamically to reach 40+ properties across multiple locations and categories
const types: ('villa' | 'penthouse' | 'waterfront' | 'commercial' | 'development' | 'estate')[] = [
  'villa', 'penthouse', 'waterfront', 'commercial', 'development', 'estate'
];
const statuses: ('buy' | 'rent')[] = ['buy', 'rent'];
const cities = ['Malibu', 'Bel Air', 'Miami', 'Key West', 'Aspen', 'New York', 'Palm Beach', 'Beverly Hills'];
const streetNames = ['Sunset Blvd', 'Ocean Drive', 'Chalon Rd', 'Star Island Dr', 'Red Mountain Rd', 'Park Avenue', 'Worth Ave', 'Mulholland Dr'];
const designStyles = [
  'Minimalist Glass', 'Mid-century Architectural', 'Brutalist Concrete', 'Modern Coastal', 'French Classical Heritage', 'Futuristic Organic'
];

// Generate dynamic properties to guarantee 40+ total
for (let i = 9; i <= 42; i++) {
  const type = types[i % types.length];
  const status = statuses[i % statuses.length];
  const city = cities[i % cities.length];
  const street = streetNames[i % streetNames.length];
  const style = designStyles[i % designStyles.length];
  
  // Customize price based on status and type
  const isRent = status === 'rent';
  let price = 0;
  if (isRent) {
    price = Math.round((12000 + (i * 1250)) / 100) * 100;
  } else {
    price = Math.round((2500000 + (i * 1450000)) / 50000) * 50000;
    if (type === 'commercial') price += 20000000;
    if (type === 'estate') price += 15000000;
  }

  const bedrooms = type === 'commercial' ? 0 : (3 + (i % 6));
  const bathrooms = type === 'commercial' ? (4 + (i % 8)) : (bedrooms + 1 + (i % 2));
  const size = 1500 + (i * 450) + (type === 'commercial' ? 12000 : 0);
  const agentId = `agent-${1 + (i % 4)}`;

  // Pick a nice property photo
  const unsplashPhotoIds = [
    'photo-1600585154340-be6161a56a0c',
    'photo-1600596542815-ffad4c1539a9',
    'photo-1613490493576-7fde63acd811',
    'photo-1613977257363-707ba9348227',
    'photo-1512917774080-9991f1c4c750',
    'photo-1513694203232-719a280e022f',
    'photo-1600607687939-ce8a6c25118c',
    'photo-1564013799919-ab600027ffc6',
    'photo-1580587771525-78b9dba3b914',
    'photo-1512915922686-57c11dde9b6b',
    'photo-1486406146926-c627a92ad1ab',
    'photo-1464938050520-ef2270bb8ce8',
    'photo-1545324418-cc1a3fa10c00'
  ];
  const photoId = unsplashPhotoIds[i % unsplashPhotoIds.length];

  properties.push({
    id: `prop-${i}`,
    title: `${city} ${style} ${type.charAt(0).toUpperCase() + type.slice(1)}`,
    description: `A breathtaking ${style.toLowerCase()} structure in the most prestigious area of ${city}. This meticulously designed premium property sets new standards for modern luxury, combining bespoke craftsmanship, custom integrated smart automated features, expansive state-of-the-art spatial design, and dramatic lighting.`,
    price,
    type,
    status,
    location: `${100 + i * 14} ${street}, ${city}`,
    city,
    bedrooms,
    bathrooms,
    size,
    image: `https://images.unsplash.com/${photoId}?auto=format&fit=crop&q=80&w=1200`,
    gallery: [
      `https://images.unsplash.com/${photoId}?auto=format&fit=crop&q=80&w=1200`,
      `https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&q=80&w=1200`,
      `https://images.unsplash.com/photo-1600566753376-12c8ab7fb75b?auto=format&fit=crop&q=80&w=1200`
    ],
    amenities: [
      'Smart Automations', 'Heated Lounge pool', 'State-of-the-art Security', 'Italian Marble Flooring', 
      'Gourmet Professional Kitchen', 'Skyline Terraces', 'Wine cellar cooling', 'Private Wellness Sauna'
    ].slice(0, 4 + (i % 5)),
    yearBuilt: 2020 + (i % 6),
    featured: i % 4 === 0,
    luxury: i % 2 === 0 || price > 15000000,
    rating: Number((4.5 + (i % 6) * 0.1).toFixed(1)),
    agentId,
    virtualTourUrl: '#virtual-tour',
    lat: 34.0 + (i * 0.015),
    lng: -118.0 - (i * 0.015),
    schools: [
      { name: `${city} Prep Academic Academy`, distance: '1.4 miles', rating: 9 }
    ],
    hospitals: [
      { name: `${city} Private Medical Center`, distance: '2.1 miles' }
    ]
  });
}

export const testimonials: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Sir Charles Montague',
    role: 'Venture Capitalist & Philanthropist',
    text: 'Reality Homes redefined what luxury means to me. Their Private Office handled our Malibu acquisition with complete discretion and professional accuracy. Truly a world-class real estate experience.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'test-2',
    name: 'Dr. Evelyn Fontaine',
    role: 'Renowned Neurologist',
    text: 'From the virtual interactive tour and drone cinematic layout down to the actual physical viewing, the attention to detail was immaculate. I found my architectural glass sanctuary in Bel Air in record time.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=300'
  },
  {
    id: 'test-3',
    name: 'Kenji & Maya Tanaka',
    role: 'Art Curators',
    text: 'As collectors, we appreciate structural proportion and lighting. Marcus and Alexander found us a waterfront architectural masterpiece that serves as both a residence and a private gallery.',
    rating: 5,
    image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=300'
  }
];

export const blogPosts: BlogPost[] = [
  {
    id: 'blog-1',
    title: 'The Rise of Volcanic Basalt in Cliffside Modernism',
    excerpt: 'Architectural experts explore how volcanic basalt and low-iron glass are defining the new decade of high-end oceanfront architecture.',
    content: 'Luxury real estate is shifting away from simple concrete arches to raw structural authenticity. Basalt stone, textured charcoal steel, and oversized low-iron structural glass panels are taking over the coastlines. We look closely at how Malibu cliffside builds are using these dense volcanic materials to create structures that feel carved right out of the natural land.',
    date: 'June 28, 2026',
    author: 'Elena Rostova',
    category: 'Architecture',
    image: 'https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&q=80&w=600',
    readTime: '5 min read'
  },
  {
    id: 'blog-2',
    title: 'Discretion & Disruption: The State of Global Private Offices',
    excerpt: 'How the world\'s top 0.01% are quietly acquiring ultra-prime assets through private real estate syndicates.',
    content: 'Off-market listings represent over 40% of luxury transactions above $25M in key cities like New York, London, and Miami. To preserve absolute privacy, transactions are brokered within discrete invite-only syndicates. Alexander Sterling breaks down the mechanics of private office representation and off-market asset allocation.',
    date: 'July 02, 2026',
    author: 'Alexander Sterling',
    category: 'Private Equity',
    image: 'https://images.unsplash.com/photo-1507089947368-19c1da9775ae?auto=format&fit=crop&q=80&w=600',
    readTime: '7 min read'
  },
  {
    id: 'blog-3',
    title: 'The Smart Home of 2026: Low-Voltage Ambient Automation',
    excerpt: 'Smart home assistants are giving way to passive, low-voltage localized AI that orchestrates environments dynamically.',
    content: 'The era of loudly commanding smart home speakers is ending. Modern luxury estates integrate passive sensors, self-learning localized climate controls, and micro-zoned ambient lighting that match circadian rhythms automatically. These advanced systems increase energy efficiency while delivering an incredibly high level of custom comfort.',
    date: 'July 05, 2026',
    author: 'Marcus Chen',
    category: 'Design & Tech',
    image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?auto=format&fit=crop&q=80&w=600',
    readTime: '4 min read'
  }
];

export const partnerBrands = [
  'Sotheby\'s Preferred', 'Christie\'s International', 'Elite Architect Digest', 'Savills Global Partner', 
  'Knight Frank Elite', 'Maison & Objet', 'Luxe Design Guild', 'Prestige Yachts Circle'
];
