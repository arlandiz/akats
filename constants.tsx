
import React from 'react';
import { 
  Hammer, 
  ShieldCheck, 
  Droplets, 
  Zap, 
  Construction, 
  Home, 
  Layers, 
  Grid, 
  Wind, 
  Waves,
  HardHat
} from 'lucide-react';
import { ServiceCategory, ServiceDetail } from './types';

export const PRIMARY_COLOR = '#E61B27';

export const SERVICES: ServiceDetail[] = [
  {
    id: 'demo',
    category: ServiceCategory.DEMOLITION,
    title: 'Precision Demolition',
    description: 'Safe, controlled removal of structures to clear the way for your next project. We handle debris removal and site preparation with full permit compliance.',
    benefits: ['Hazard mitigation', 'Environmentally responsible disposal', 'Safety-first protocols'],
    icon: 'Hammer'
  },
  {
    id: 'tuck',
    category: ServiceCategory.TUCKPOINTING,
    title: 'Expert Tuckpointing',
    description: 'Restore the structural integrity and aesthetic beauty of your brickwork. We replace deteriorating mortar to prevent water infiltration and crumbling.',
    benefits: ['Stops moisture damage', 'Increases property value', 'Structural reinforcement'],
    icon: 'Layers'
  },
  {
    id: 'roof',
    category: ServiceCategory.ROOFING,
    title: 'Roofing & Parapet Repair',
    description: 'From emergency leak repairs to complete roof replacements and parapet wall maintenance. We ensure your building stays dry and secure.',
    benefits: ['Storm damage repair', 'Licensed roofing specialists', 'Long-lasting materials'],
    icon: 'Home'
  },
  {
    id: 'concrete',
    category: ServiceCategory.CONCRETE,
    title: 'Concrete & Masonry',
    description: 'Professional walkways, driveways, and foundation work. We deliver smooth, durable finishes that withstand the elements.',
    benefits: ['High-durability mixes', 'Precision leveling', 'Custom textures available'],
    icon: 'Grid'
  },
  {
    id: 'reno',
    category: ServiceCategory.RENOVATION,
    title: 'Kitchen & Bath Remodeling',
    description: 'Transform your living spaces with high-end renovations. We manage plumbing, electrical, and cabinetry from concept to completion.',
    benefits: ['Modernized layouts', 'Increased home value', 'Architectural support'],
    icon: 'Construction'
  },
  {
    id: 'decks',
    category: ServiceCategory.DECKS,
    title: 'Decks & Porches',
    description: 'Custom design and construction of outdoor living spaces. We repair existing structures or build new multi-level porches.',
    benefits: ['Code-compliant structures', 'Safety inspections', 'Quality wood & composite'],
    icon: 'Zap'
  }
];

export const SERVICE_ICONS: Record<string, React.ReactNode> = {
  Hammer: <Hammer className="w-8 h-8" />,
  Layers: <Layers className="w-8 h-8" />,
  Home: <Home className="w-8 h-8" />,
  Grid: <Grid className="w-8 h-8" />,
  Construction: <Construction className="w-8 h-8" />,
  Zap: <Zap className="w-8 h-8" />,
  Shield: <ShieldCheck className="w-8 h-8" />,
  Water: <Droplets className="w-8 h-8" />,
  Wind: <Wind className="w-8 h-8" />,
  Waves: <Waves className="w-8 h-8" />,
  HardHat: <HardHat className="w-8 h-8" />
};

export const TESTIMONIALS = [
  {
    name: "John Miller",
    text: "Akats handled our tuckpointing and roofing perfectly. Professional, on time, and the site was spotless when they left.",
    rating: 5
  },
  {
    name: "Elena Rodriguez",
    text: "They managed the permits for our porch reconstruction and did a phenomenal job. Highly recommend their architectural services too.",
    rating: 5
  },
  {
    name: "Robert Kowalski",
    text: "The best construction crew in Chicago. They fixed my parapet wall and gutters. Fair pricing and great communication.",
    rating: 5
  }
];
