export interface School {
  name: string;
  distance: string;
  rating: number;
}

export interface Hospital {
  name: string;
  distance: string;
}

export interface Property {
  id: string;
  title: string;
  description: string;
  price: number;
  type: 'villa' | 'penthouse' | 'waterfront' | 'commercial' | 'development' | 'estate';
  status: 'buy' | 'rent';
  location: string;
  city: string;
  bedrooms: number;
  bathrooms: number;
  size: number; // in Sq.Ft.
  image: string;
  gallery: string[];
  amenities: string[];
  yearBuilt: number;
  featured: boolean;
  luxury: boolean;
  rating: number;
  agentId: string;
  virtualTourUrl?: string;
  floorPlanUrl?: string;
  videoUrl?: string;
  lat: number;
  lng: number;
  schools: School[];
  hospitals: Hospital[];
}

export interface Agent {
  id: string;
  name: string;
  role: string;
  rating: number;
  languages: string[];
  image: string;
  phone: string;
  email: string;
  bio: string;
  whatsapp: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  text: string;
  rating: number;
  image: string;
  videoUrl?: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  author: string;
  category: string;
  image: string;
  readTime: string;
}

export interface AiRecommendationResponse {
  recommendedIds: string[];
  explanations: Record<string, string>;
  message: string;
}
