
import React, { useState } from 'react';
import { Menu, X, Phone, Mail, Clock, Globe } from 'lucide-react';
import { AppView } from '../types';
import BrandLogo from './BrandLogo';

interface LayoutProps {
  children: React.ReactNode;
  activeView: AppView;
  setActiveView: (view: AppView) => void;
  onVoiceBotClick: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, onVoiceBotClick }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { label: string; view: AppView }[] = [
    { label: 'Home', view: 'home' },
    { label: 'Services', view: 'services' },
    { label: 'Gallery', view: 'gallery' },
    { label: 'About', view: 'about' },
    { label: 'Contact', view: 'contact' },
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col font-sans">
      {/* Fixed Glassy Header Wrapper */}
      <header className="fixed top-0 left-0 right-0 z-40 w-full transition-all duration-300">
        {/* Top bar - Very transparent charcoal with high blur */}
        <div className="bg-charcoal/40 backdrop-blur-[30px] text-white text-xs py-2 hidden md:block border-b border-white/10">
          <div className="container mx-auto px-4 flex justify-between items-center">
            <div className="flex gap-6">
              <span className="flex items-center gap-1.5 hover:text-akats transition-colors cursor-default drop-shadow-sm">
                <Phone size={14} className="text-akats" /> (773) 829-8472
              </span>
              <span className="flex items-center gap-1.5 hover:text-akats transition-colors cursor-default drop-shadow-sm">
                <Mail size={14} className="text-akats" /> info@akatsconstruction.com
              </span>
            </div>
            <div className="flex gap-6">
              <span className="flex items-center gap-1.5 cursor-default drop-shadow-sm"><Clock size={14} className="text-akats" /> Mon-Sat: 7AM - 6PM</span>
              <div className="flex gap-2 items-center drop-shadow-sm">
                 <Globe size={14} className="text-akats" />
                 <span className="font-bold">EN / ES / PL</span>
              </div>
            </div>
          </div>
        </div>

        {/* Main Nav - Highly transparent white with very deep blur for "out of focus" effect */}
        <div className="bg-white/5 backdrop-blur-[50px] border-b border-white/20 shadow-xl shadow-black/10">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            {/* Logo Container with subtle glassy background for definition against the header */}
            <div 
              className="flex items-center cursor-pointer bg-white/10 backdrop-blur-[15px] hover:bg-white/30 transition-all rounded-xl px-5 py-3 border border-white/40 shadow-sm" 
              onClick={() => setActiveView('home')}
            >
               <BrandLogo className="h-10 md:h-16 w-auto" />
            </div>

            <nav className="hidden md:flex items-center gap-10">
              {navItems.map((item) => (
                <button
                  key={item.view}
                  onClick={() => setActiveView(item.view)}
                  className={`font-bold uppercase tracking-widest text-sm transition-all duration-300 border-b-2 py-1 drop-shadow-md ${
                    activeView === item.view ? 'text-akats border-akats' : 'text-charcoal/90 border-transparent hover:text-akats'
                  }`}
                >
                  {item.label}
                </button>
              ))}
              <button 
                onClick={onVoiceBotClick}
                className="bg-akats text-white px-7 py-3.5 rounded-xl shadow-2xl shadow-akats/40 font-black text-sm uppercase hover:bg-red-700 hover:-translate-y-1 active:translate-y-0 transition-all flex items-center gap-2"
              >
                <Phone size={18} /> Speak With Us Now
              </button>
            </nav>

            <button className="md:hidden text-charcoal p-3 bg-white/20 backdrop-blur-md rounded-xl border border-white/30" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-white/80 backdrop-blur-[80px] flex flex-col p-6 animate-in fade-in zoom-in-95 duration-500">
          <div className="flex justify-between items-center mb-12">
            <div className="bg-white/40 rounded-2xl p-3 border border-white/60 shadow-lg">
              <BrandLogo className="h-12 w-auto" />
            </div>
            <button onClick={() => setMobileMenuOpen(false)} className="p-3 bg-charcoal/5 rounded-full"><X size={32} /></button>
          </div>
          <div className="flex flex-col gap-10">
            {navItems.map((item) => (
              <button
                key={item.view}
                onClick={() => { setActiveView(item.view); setMobileMenuOpen(false); }}
                className="text-4xl font-display uppercase font-black text-charcoal text-left border-b border-black/5 pb-6 flex justify-between items-center group"
              >
                <span className="group-hover:text-akats transition-colors">{item.label}</span>
                <span className="text-akats opacity-30 group-hover:opacity-100 transition-opacity">→</span>
              </button>
            ))}
            <button 
              onClick={() => { onVoiceBotClick(); setMobileMenuOpen(false); }}
              className="mt-6 bg-akats text-white p-6 rounded-2xl font-black text-xl uppercase flex items-center justify-center gap-3 shadow-2xl shadow-akats/40 hover:scale-[1.02] transition-transform"
            >
              <Phone size={28} /> Speak With Us Now
            </button>
          </div>
        </div>
      )}

      {/* 
        Main content area. 
        Hero image runs directly through to the top.
      */}
      <main className={`flex-grow ${activeView === 'home' ? 'pt-0' : 'pt-32 md:pt-48'}`}>
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-charcoal text-white pt-24 pb-12">
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-16 border-b border-white/10 pb-20 mb-12">
          <div className="space-y-8">
            <BrandLogo variant="light" className="h-12 w-auto" />
            <p className="text-gray-400 text-base leading-relaxed max-w-xs">
              Chicago's premier construction experts. We specialize in restorations, renovations, and structural repairs with a commitment to transparency and excellence.
            </p>
            <div className="flex gap-4">
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-white/80">Licensed</div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-white/80">Insured</div>
              <div className="bg-white/5 border border-white/10 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-widest text-white/80">Bonded</div>
            </div>
          </div>
          <div>
            <h4 className="font-display uppercase font-black text-xl mb-10 text-akats tracking-widest">Our Services</h4>
            <ul className="space-y-4 text-gray-400 font-medium">
              <li className="hover:text-akats transition-colors cursor-pointer flex items-center gap-2" onClick={() => setActiveView('services')}><span className="w-1.5 h-1.5 bg-akats rounded-full"></span> Residential Remodeling</li>
              <li className="hover:text-akats transition-colors cursor-pointer flex items-center gap-2" onClick={() => setActiveView('services')}><span className="w-1.5 h-1.5 bg-akats rounded-full"></span> Masonry & Tuckpointing</li>
              <li className="hover:text-akats transition-colors cursor-pointer flex items-center gap-2" onClick={() => setActiveView('services')}><span className="w-1.5 h-1.5 bg-akats rounded-full"></span> Roofing & Parapets</li>
              <li className="hover:text-akats transition-colors cursor-pointer flex items-center gap-2" onClick={() => setActiveView('services')}><span className="w-1.5 h-1.5 bg-akats rounded-full"></span> Decks & Porches</li>
              <li className="hover:text-akats transition-colors cursor-pointer flex items-center gap-2" onClick={() => setActiveView('services')}><span className="w-1.5 h-1.5 bg-akats rounded-full"></span> Demolition & Cleanup</li>
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase font-black text-xl mb-10 text-akats tracking-widest">Contact Us</h4>
            <ul className="space-y-6 text-gray-400 font-medium">
              <li className="flex gap-4 items-start">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-akats"><Phone size={20} /></div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm uppercase mb-1">Call Us</span>
                  <span className="text-lg">(773) 829-8472</span>
                </div>
              </li>
              <li className="flex gap-4 items-start">
                <div className="bg-white/5 p-3 rounded-xl border border-white/10 text-akats"><Mail size={20} /></div>
                <div className="flex flex-col">
                  <span className="text-white font-bold text-sm uppercase mb-1">Email</span>
                  <span className="text-lg">info@akatsconstruction.com</span>
                </div>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="font-display uppercase font-black text-xl mb-10 text-akats tracking-widest">Free Estimate</h4>
            <p className="text-gray-400 mb-8 leading-relaxed font-medium">Let's discuss your next project. Professional consultations are always free and no-obligation.</p>
            <button 
              onClick={() => setActiveView('contact')}
              className="w-full bg-akats hover:bg-red-700 py-5 rounded-2xl font-black uppercase tracking-widest transition-all shadow-2xl shadow-akats/20 hover:scale-[1.02] active:scale-100"
            >
              Request Quote
            </button>
          </div>
        </div>
        <div className="container mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6 text-sm text-gray-500 font-bold uppercase tracking-wider">
          <p>© {new Date().getFullYear()} Akats Construction Inc. All Rights Reserved.</p>
          <div className="flex gap-8">
            <span className="hover:text-white transition-colors cursor-pointer">Privacy Policy</span>
            <span className="hover:text-white transition-colors cursor-pointer">Terms of Service</span>
            <span className="hover:text-white transition-colors cursor-pointer">Cookies</span>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
