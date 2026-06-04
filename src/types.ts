export interface Project {
  id: string;
  title: string;
  category: "living" | "bedroom" | "kitchen" | "villas" | "apartments" | "commercial" | "office";
  image: string;
  beforeImage?: string;
  description: string;
  location: string;
  year: string;
  size: string;
  durationString: string;
  highlights: string[];
  walkthrough3D?: string; // Embedded video or interactive mock
}

export interface Service {
  id: string;
  title: string;
  icon: string;
  description: string;
  features: string[];
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio: string;
}

export interface Testimonial {
  id: string;
  name: string;
  location: string;
  projectType: string;
  rating: number;
  text: string;
  image: string;
}

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  date: string;
  category: string;
  readTime: string;
  image: string;
  tags: string[];
}

export interface Material {
  id: string;
  name: string;
  category: "woods" | "marbles" | "metals" | "textiles";
  image: string;
  description: string;
  priceLevel: "Premium" | "Elite" | "Luxury";
  properties: string[];
}

export interface CostEstimateItem {
  name: string;
  premium: number;
  elite: number;
  luxury: number;
}
