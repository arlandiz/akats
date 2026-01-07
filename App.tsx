
import React, { useState } from 'react';
import Layout from './components/Layout';
import Chatbot from './components/Chatbot';
import VoiceBot from './components/VoiceBot';
import ContactForm from './components/ContactForm';
import { AppView, ServiceCategory } from './types';
import { SERVICES, SERVICE_ICONS, TESTIMONIALS } from './constants';
import { ShieldCheck, HardHat, ScrollText, Ruler, ChevronRight, Star, Quote, Phone, Mail } from 'lucide-react';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<AppView>('home');
  const [showVoiceBot, setShowVoiceBot] = useState(false);

  const renderHome = () => (
    <>
      {/* Hero Section */}
      <section className="relative h-[650px] md:h-[900px] flex items-center overflow-hidden bg-charcoal">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/id/1070/1920/1080?grayscale" 
            alt="Construction" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/50 to-transparent"></div>
        </div>
        
        <div className="container mx-auto px-4 relative z-10 pt-20 md:pt-32">
          <div className="max-w-3xl">
            <h1 className="font-display text-5xl md:text-8xl font-black text-white leading-tight uppercase mb-6 drop-shadow-2xl">
              Expert <span className="text-akats">Construction</span> <br /> 
              Defined by Quality.
            </h1>
            <p className="text-lg md:text-2xl text-gray-300 mb-10 leading-relaxed max-w-2xl drop-shadow-md">
              From precision demolition to high-end bathroom renovations. Chicago’s trusted, licensed, and insured partner for residential and commercial excellence.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button 
                onClick={() => setActiveView('contact')}
                className="bg-akats text-white px-10 py-5 rounded-lg font-bold text-lg uppercase hover:bg-red-700 hover:scale-105 active:scale-95 transition-all shadow-xl shadow-akats/30"
              >
                Get a Free Estimate
              </button>
              <button 
                onClick={() => setShowVoiceBot(true)}
                className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-10 py-5 rounded-lg font-bold text-lg uppercase hover:bg-white/20 transition-all flex items-center justify-center gap-2"
              >
                Speak With Us Now
              </button>
            </div>
            
            <div className="mt-12 flex flex-wrap gap-8">
              {[
                { icon: <ShieldCheck className="text-akats" />, text: "Licensed, Bonded & Insured" },
                { icon: <HardHat className="text-akats" />, text: "City Permits Handled" },
                { icon: <ScrollText className="text-akats" />, text: "Architects Available" }
              ].map((badge, i) => (
                <div key={i} className="flex items-center gap-2 text-white/80 font-semibold bg-white/5 backdrop-blur-sm px-3 py-1.5 rounded-full border border-white/5">
                  {badge.icon}
                  <span>{badge.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid Preview */}
      <section className="py-24 bg-concrete">
        <div className="container mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
            <div>
              <span className="text-akats font-bold uppercase tracking-widest text-sm">What We Do</span>
              <h2 className="font-display text-4xl md:text-5xl font-bold text-charcoal uppercase mt-2">Our Core Services</h2>
            </div>
            <button 
              onClick={() => setActiveView('services')}
              className="text-akats font-bold flex items-center gap-1 hover:gap-3 transition-all"
            >
              View All Services <ChevronRight size={20} />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SERVICES.map((service) => (
              <div 
                key={service.id} 
                className="bg-white p-8 rounded-2xl shadow-lg border-b-4 border-transparent hover:border-akats hover:-translate-y-2 transition-all duration-300 group"
              >
                <div className="text-akats mb-6 bg-red-50 w-16 h-16 rounded-xl flex items-center justify-center group-hover:bg-akats group-hover:text-white transition-all">
                  {SERVICE_ICONS[service.icon]}
                </div>
                <h3 className="text-xl font-bold text-charcoal mb-3">{service.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed mb-6">
                  {service.description}
                </p>
                <button 
                  onClick={() => setActiveView('contact')}
                  className="text-xs font-black uppercase tracking-widest text-akats hover:text-charcoal transition-colors"
                >
                  Book Free Estimate
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-4 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="relative">
            <img 
              src="https://picsum.photos/id/1018/800/600" 
              alt="Finished Project" 
              className="rounded-3xl shadow-2xl relative z-10"
            />
            <div className="absolute -bottom-8 -right-8 bg-akats text-white p-8 rounded-2xl z-20 hidden md:block">
              <div className="text-5xl font-black font-display">15+</div>
              <div className="text-sm font-bold uppercase tracking-widest opacity-80">Years Excellence</div>
            </div>
            <div className="absolute -top-8 -left-8 bg-charcoal w-48 h-48 rounded-3xl -z-10 opacity-10"></div>
          </div>
          
          <div className="space-y-6">
            <span className="text-akats font-bold uppercase tracking-widest text-sm">Why Choose Akats</span>
            <h2 className="font-display text-4xl md:text-5 grandfather-5xl font-bold text-charcoal uppercase">Chicago's Premier Construction Partner</h2>
            <p className="text-gray-600 leading-relaxed text-lg">
              We specialize in small to medium-scale residential and commercial projects. Whether it's structural restoration like tuckpointing and masonry, or interior transformations like kitchen and bath renovations, we handle it all.
            </p>
            <div className="space-y-4">
              {[
                "Licensed, Insured, and Bonded Professional Crew",
                "Full-Service Permitting and Architectural Support",
                "Dedicated Multilingual Project Managers (EN/ES/PL)",
                "Quality Materials and Code-Compliant Craftsmanship"
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 font-bold text-charcoal">
                  <div className="bg-red-100 text-akats p-1 rounded-full">
                    <ShieldCheck size={18} />
                  </div>
                  {item}
                </div>
              ))}
            </div>
            <button 
              onClick={() => setActiveView('about')}
              className="inline-block border-2 border-charcoal text-charcoal px-8 py-3 rounded font-bold uppercase hover:bg-charcoal hover:text-white transition-all mt-4"
            >
              Learn More About Us
            </button>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 bg-charcoal text-white overflow-hidden">
        <div className="container mx-auto px-4 text-center mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold uppercase">Customer Testimonials</h2>
        </div>
        <div className="container mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {TESTIMONIALS.map((t, i) => (
            <div key={i} className="bg-white/5 backdrop-blur-md p-8 rounded-3xl border border-white/10 relative">
              <Quote className="absolute top-6 right-8 text-akats opacity-30" size={40} />
              <div className="flex gap-1 mb-6">
                {[...Array(5)].map((_, j) => <Star key={j} size={16} className="fill-akats text-akats" />)}
              </div>
              <p className="text-gray-300 italic mb-8 leading-relaxed">"{t.text}"</p>
              <div className="font-bold uppercase tracking-widest text-akats">{t.name}</div>
              <div className="text-xs text-gray-500 font-semibold">Verified Client</div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-akats">
        <div className="container mx-auto px-4 text-center text-white">
          <h2 className="font-display text-4xl md:text-6xl font-bold uppercase mb-8">Ready to Start Your Project?</h2>
          <p className="text-xl mb-12 opacity-90 max-w-2xl mx-auto">
            Contact us today for a 100% free, no-obligation on-site estimate. Our team is ready to bring your vision to life.
          </p>
          <button 
            onClick={() => setActiveView('contact')}
            className="bg-charcoal text-white px-12 py-5 rounded-xl font-bold text-xl uppercase hover:bg-black hover:scale-105 active:scale-95 transition-all shadow-2xl"
          >
            Request Free Estimate
          </button>
        </div>
      </section>
    </>
  );

  const renderServices = () => (
    <div className="py-20 bg-concrete">
      <div className="container mx-auto px-4 text-center mb-16">
        <h1 className="font-display text-5xl md:text-7xl font-bold text-charcoal uppercase">Our Services</h1>
        <p className="text-gray-500 max-w-2xl mx-auto mt-4">
          Comprehensive construction solutions for every need. We pride ourselves on reliability and professional execution.
        </p>
      </div>
      <div className="container mx-auto px-4 space-y-20">
        {SERVICES.map((s, i) => (
          <div key={s.id} className={`flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>
            <div className="flex-1">
              <img 
                src={`https://picsum.photos/id/${100 + i}/800/500`} 
                alt={s.title} 
                className="rounded-3xl shadow-xl w-full object-cover aspect-video"
              />
            </div>
            <div className="flex-1 space-y-6">
              <div className="text-akats bg-red-50 inline-block p-4 rounded-2xl">
                {SERVICE_ICONS[s.icon]}
              </div>
              <h2 className="font-display text-4xl font-bold text-charcoal uppercase">{s.title}</h2>
              <p className="text-gray-600 leading-relaxed text-lg">{s.description}</p>
              <div className="space-y-3">
                {s.benefits.map((b, idx) => (
                  <div key={idx} className="flex items-center gap-2 font-semibold text-charcoal">
                    <div className="w-2 h-2 bg-akats rounded-full"></div>
                    {b}
                  </div>
                ))}
              </div>
              <button 
                onClick={() => setActiveView('contact')}
                className="bg-akats text-white px-8 py-4 rounded font-bold uppercase tracking-wider hover:bg-red-700 transition-colors shadow-lg shadow-akats/20"
              >
                Schedule Estimate
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const renderContact = () => (
    <div className="py-24 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h1 className="font-display text-5xl font-bold text-charcoal uppercase">Get A Free Quote</h1>
            <p className="text-gray-500 mt-4">Fill out the form below and we'll get back to you within 24 hours.</p>
          </div>
          <ContactForm />
          
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <Phone className="mx-auto text-akats mb-4" size={32} />
                <h4 className="font-bold text-charcoal uppercase text-sm mb-2">Call Us</h4>
                <p className="text-gray-600">(773) 829-8472</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <Mail className="mx-auto text-akats mb-4" size={32} />
                <h4 className="font-bold text-charcoal uppercase text-sm mb-2">Email Us</h4>
                <p className="text-gray-600">info@akatsconstruction.com</p>
             </div>
             <div className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm">
                <Ruler className="mx-auto text-akats mb-4" size={32} />
                <h4 className="font-bold text-charcoal uppercase text-sm mb-2">Estimate Hours</h4>
                <p className="text-gray-600">Mon - Sat: 8AM - 5PM</p>
             </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Layout activeView={activeView} setActiveView={setActiveView} onVoiceBotClick={() => setShowVoiceBot(true)}>
      {activeView === 'home' && renderHome()}
      {activeView === 'services' && renderServices()}
      {activeView === 'contact' && renderContact()}
      {activeView === 'about' && (
        <div className="py-24">
          <div className="container mx-auto px-4 max-w-4xl">
            <h1 className="font-display text-5xl font-bold text-charcoal uppercase mb-8 text-center">About Akats Construction</h1>
            <div className="prose prose-lg text-gray-600 mx-auto">
              <p>
                Founded on the principles of integrity, quality, and reliability, Akats Construction Inc. has grown to become a leading general contractor in the Chicago area. We specialize in both residential and light commercial projects, offering a "one-stop shop" experience for property owners.
              </p>
              <p>
                What sets us apart is our commitment to a stress-free construction experience. We handle the heavy lifting—from securing necessary city permits and coordinating with architects to the final cleanup on site. 
              </p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12 not-prose">
                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-akats">
                   <h3 className="font-bold text-charcoal text-xl mb-2">Our Mission</h3>
                   <p className="text-gray-500 italic">"To deliver superior construction services with a focus on structural longevity and customer satisfaction."</p>
                </div>
                <div className="bg-gray-50 p-6 rounded-2xl border-l-4 border-charcoal">
                   <h3 className="font-bold text-charcoal text-xl mb-2">Our Vision</h3>
                   <p className="text-gray-500 italic">"To be the first name Chicagoans think of when they need a contractor they can truly trust."</p>
                </div>
              </div>
              <p>
                Whether it's the meticulous work of tuckpointing a historic brick home, or the complex engineering of a multi-level deck, we treat every project with the same level of professional care and attention to detail.
              </p>
            </div>
            <div className="mt-16 text-center">
              <button 
                 onClick={() => setActiveView('contact')}
                 className="bg-akats text-white px-12 py-4 rounded-xl font-bold uppercase hover:bg-red-700 transition-all"
              >
                Let's Build Together
              </button>
            </div>
          </div>
        </div>
      )}
      {activeView === 'gallery' && (
        <div className="py-24 bg-concrete">
           <div className="container mx-auto px-4">
              <div className="text-center mb-16">
                 <h1 className="font-display text-5xl font-bold text-charcoal uppercase mb-4">Project Gallery</h1>
                 <p className="text-gray-500">Real results for real clients across Chicago.</p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                 {[...Array(6)].map((_, i) => (
                    <div key={i} className="group relative overflow-hidden rounded-2xl shadow-xl aspect-square">
                       <img 
                          src={`https://picsum.photos/id/${10 + i}/800/800`} 
                          alt="Project" 
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                       />
                       <div className="absolute inset-0 bg-charcoal/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 backdrop-blur-sm">
                          <div className="text-center p-6">
                             <div className="text-akats font-bold uppercase text-xs mb-2">Featured Project</div>
                             <h4 className="text-white font-bold text-xl uppercase font-display">Completed Service</h4>
                             <button onClick={() => setActiveView('contact')} className="mt-4 text-white border border-white px-4 py-2 rounded text-xs font-bold uppercase hover:bg-white hover:text-charcoal transition-colors">Request Info</button>
                          </div>
                       </div>
                    </div>
                 ))}
              </div>
           </div>
        </div>
      )}

      <Chatbot />
      {showVoiceBot && <VoiceBot onClose={() => setShowVoiceBot(false)} />}
    </Layout>
  );
};

export default App;
