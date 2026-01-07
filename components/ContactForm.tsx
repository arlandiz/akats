
import React, { useState } from 'react';
import { User, Phone, Mail, MapPin, Calendar, Wrench, CheckCircle2 } from 'lucide-react';
import { EstimateIntake, ServiceCategory } from '../types';

const ContactForm: React.FC = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<Partial<EstimateIntake>>({
    language: 'English'
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleNext = () => setStep(s => s + 1);
  const handlePrev = () => setStep(s => s - 1);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="bg-white p-12 rounded-2xl shadow-xl text-center border-t-8 border-akats">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 size={48} />
        </div>
        <h2 className="text-3xl font-display font-bold text-charcoal mb-4 uppercase">Request Received!</h2>
        <p className="text-gray-600 mb-8 max-w-md mx-auto">
          Thank you for choosing Akats Construction. One of our project managers will contact you within 24 hours to schedule your free on-site estimate.
        </p>
        <button 
          onClick={() => setIsSubmitted(false)}
          className="bg-charcoal text-white px-8 py-3 rounded font-bold uppercase hover:bg-black transition-colors"
        >
          Send Another Request
        </button>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-gray-100">
      <div className="bg-charcoal p-8 text-white relative">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-display font-bold uppercase">Free Estimate Intake</h2>
          <span className="bg-akats px-3 py-1 rounded-full text-xs font-bold">Step {step} of 3</span>
        </div>
        <div className="w-full bg-gray-700 h-1.5 rounded-full">
          <div 
            className="bg-akats h-full rounded-full transition-all duration-500" 
            style={{ width: `${(step/3)*100}%` }}
          ></div>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="p-8">
        {step === 1 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <h3 className="font-bold text-lg text-charcoal border-b pb-2 flex items-center gap-2">
              <User size={20} className="text-akats" /> Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Full Name</label>
                <input 
                  required
                  type="text" 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors" 
                  placeholder="John Doe"
                  value={formData.name || ''}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Phone Number</label>
                <input 
                  required
                  type="tel" 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors" 
                  placeholder="(000) 000-0000"
                  value={formData.phone || ''}
                  onChange={(e) => setFormData({...formData, phone: e.target.value})}
                />
              </div>
              <div className="space-y-1 md:col-span-2">
                <label className="text-xs font-bold text-gray-500 uppercase">Email Address</label>
                <input 
                  required
                  type="email" 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors" 
                  placeholder="john@example.com"
                  value={formData.email || ''}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>
            </div>
            <button 
              type="button" 
              onClick={handleNext}
              className="w-full bg-akats text-white py-4 rounded font-bold uppercase tracking-wider hover:bg-red-700 transition-colors mt-4"
            >
              Continue to Project Details
            </button>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <h3 className="font-bold text-lg text-charcoal border-b pb-2 flex items-center gap-2">
              <MapPin size={20} className="text-akats" /> Project Location & Type
            </h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Job Site Address</label>
                <input 
                  required
                  type="text" 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors" 
                  placeholder="Street Address, City, Zip"
                  value={formData.address || ''}
                  onChange={(e) => setFormData({...formData, address: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Type of Work</label>
                <select 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors bg-white"
                  value={formData.serviceType || ''}
                  onChange={(e) => setFormData({...formData, serviceType: e.target.value})}
                >
                  <option value="">Select a service...</option>
                  {Object.values(ServiceCategory).map(cat => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={handlePrev} className="flex-1 border-2 border-gray-200 text-charcoal py-4 rounded font-bold uppercase tracking-wider hover:bg-gray-100">Back</button>
              <button type="button" onClick={handleNext} className="flex-2 bg-akats text-white py-4 px-8 rounded font-bold uppercase tracking-wider hover:bg-red-700">Next Step</button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6 animate-in fade-in slide-in-from-right duration-300">
            <h3 className="font-bold text-lg text-charcoal border-b pb-2 flex items-center gap-2">
              <Calendar size={20} className="text-akats" /> Final Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Project Timeline</label>
                <select 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors bg-white"
                  value={formData.timeline || ''}
                  onChange={(e) => setFormData({...formData, timeline: e.target.value})}
                >
                  <option value="">Choose timeline...</option>
                  <option value="Urgent">Emergency / Urgent</option>
                  <option value="1-month">Within 1 Month</option>
                  <option value="3-months">1-3 Months</option>
                  <option value="Planning">Just Researching</option>
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-bold text-gray-500 uppercase">Preferred Language</label>
                <select 
                  className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors bg-white"
                  value={formData.language || 'English'}
                  onChange={(e) => setFormData({...formData, language: e.target.value as any})}
                >
                  <option value="English">English</option>
                  <option value="Spanish">Spanish / Español</option>
                  <option value="Polish">Polish / Polski</option>
                </select>
              </div>
            </div>
            <div className="space-y-1">
              <label className="text-xs font-bold text-gray-500 uppercase">Additional Notes</label>
              <textarea 
                className="w-full border-b-2 border-gray-200 focus:border-akats py-2 outline-none transition-colors h-24 resize-none" 
                placeholder="Briefly describe your project goals..."
                value={formData.notes || ''}
                onChange={(e) => setFormData({...formData, notes: e.target.value})}
              />
            </div>
            <div className="flex gap-4">
              <button type="button" onClick={handlePrev} className="flex-1 border-2 border-gray-200 text-charcoal py-4 rounded font-bold uppercase tracking-wider hover:bg-gray-100">Back</button>
              <button type="submit" className="flex-2 bg-akats text-white py-4 px-8 rounded font-bold uppercase tracking-wider hover:bg-red-700 shadow-lg shadow-akats/20">Submit Request</button>
            </div>
          </div>
        )}
      </form>
    </div>
  );
};

export default ContactForm;
