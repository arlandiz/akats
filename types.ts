
export enum ServiceCategory {
  DEMOLITION = 'Demolition',
  TUCKPOINTING = 'Tuckpointing',
  ROOFING = 'Roofing & Repairs',
  GUTTERS = 'Gutters',
  CONCRETE = 'Concrete Work',
  RENOVATION = 'Renovations',
  DRYWALL = 'Drywall & Framing',
  ELECTRICAL = 'Electrical',
  PLUMBING = 'Plumbing',
  PARAPET = 'Parapet Walls',
  DECKS = 'Decks & Porches'
}

export interface ServiceDetail {
  id: string;
  category: ServiceCategory;
  title: string;
  description: string;
  benefits: string[];
  icon: string;
}

export interface EstimateIntake {
  name: string;
  phone: string;
  email: string;
  address: string;
  serviceType: string;
  timeline: string;
  language: 'English' | 'Spanish' | 'Polish';
  notes?: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export type AppView = 'home' | 'services' | 'about' | 'gallery' | 'contact';
