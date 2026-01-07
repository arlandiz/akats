
import React from 'react';

interface BrandLogoProps {
  className?: string;
  variant?: 'light' | 'dark';
}

const BrandLogo: React.FC<BrandLogoProps> = ({ className = "h-12 w-auto", variant = 'dark' }) => {
  // The official Akats Construction logo URL
  const logoUrl = "https://akatsconstructioninc.com/wp-content/uploads/2021/01/AkatsLogo-1.png";

  /**
   * For the 'dark' variant (on white background):
   * We apply a subtle dark drop shadow. This creates a thin "edge" around 
   * white parts of the logo (like the hard hat) making them pop against the white header.
   * 
   * For the 'light' variant (on charcoal background):
   * We use brightness/contrast to ensure the red remains vibrant and the black text
   * becomes legible (inverted/brightened).
   */
  const filterStyle = variant === 'dark' 
    ? 'drop-shadow(0px 0px 1px rgba(0,0,0,0.5))' 
    : 'brightness(0) invert(1)';

  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoUrl} 
        alt="Akats Construction Inc." 
        style={{ filter: filterStyle }}
        className="h-full w-auto object-contain transition-all duration-300"
        onError={(e) => {
          e.currentTarget.style.display = 'none';
          const fallback = e.currentTarget.parentElement?.querySelector('.logo-fallback');
          if (fallback) (fallback as HTMLElement).style.display = 'flex';
        }}
      />
      
      {/* High-fidelity SVG Fallback mimicking the official logo design */}
      <div className="logo-fallback hidden items-center h-full">
        <svg viewBox="0 0 500 150" className="h-full w-auto" xmlns="http://www.w3.org/2000/svg">
          {/* Hard Hat Element */}
          <path d="M30 45 C 30 25, 100 15, 130 45 L 140 55 C 140 65, 110 75, 80 75 C 50 75, 20 65, 20 55 Z" fill="none" stroke={variant === 'light' ? 'white' : 'black'} strokeWidth="4"/>
          <path d="M45 40 C 55 25, 95 25, 115 40" fill="none" stroke={variant === 'light' ? 'white' : 'black'} strokeWidth="3"/>
          
          {/* Roof-shaped 'A' */}
          <path d="M30 120 L115 25 L200 120" stroke="#E61B27" strokeWidth="14" fill="none" strokeLinecap="round" />
          <rect x="95" y="75" width="12" height="12" fill="#E61B27" />
          <rect x="115" y="75" width="12" height="12" fill="#E61B27" />
          <rect x="95" y="95" width="12" height="12" fill="#E61B27" />
          <rect x="115" y="95" width="12" height="12" fill="#E61B27" />
          
          {/* 'KATS' text with stylized Hammer 'T' */}
          <text x="210" y="115" fontFamily="'Oswald', sans-serif" fontSize="110" fontWeight="900" fill="#E61B27">KA</text>
          
          {/* Hammer 'T' Construction */}
          <path d="M340 50 L425 50 L425 58 L395 58 L395 115 L370 115 L370 58 L340 58 Z" fill={variant === 'light' ? 'white' : 'black'} />
          <path d="M425 54 L440 54 L440 46 L340 46" stroke={variant === 'light' ? 'white' : 'black'} strokeWidth="2" fill="none" />
          
          <text x="425" y="115" fontFamily="'Oswald', sans-serif" fontSize="110" fontWeight="900" fill="#E61B27">S</text>
          
          {/* Dark bar with sub-text */}
          <rect x="10" y="125" width="480" height="25" fill={variant === 'light' ? 'white' : '#222222'} rx="2" />
          <text x="250" y="143" fontFamily="'Inter', sans-serif" fontSize="18" fontWeight="800" fill={variant === 'light' ? '#222222' : 'white'} textAnchor="middle" letterSpacing="8">CONSTRUCTION INC.</text>
        </svg>
      </div>
    </div>
  );
};

export default BrandLogo;
