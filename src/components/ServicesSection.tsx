import React, { useState, useEffect } from 'react';
import { 
  ArrowRightCircle, 
  Search, 
  Clapperboard, 
  Target, 
  ChevronRight, 
  Check, 
  Clock, 
  Layers, 
  X,
  Sparkles
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { allImages } from '../data/imageAssets';
import { ServiceItem } from '../types';

interface ServicesSectionProps {
  onOpenContact: (presetService?: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedService(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  // Standardized image badge for all services - easily swappable
  const renderBadge = (service: ServiceItem, sizeClass: string = "w-24 h-24") => {
    return (
      <div className={`${sizeClass} rounded-full p-1 bg-gradient-to-tr from-purple-500/40 via-pink-500/40 to-cyan-500/40 shadow-xl shadow-purple-950/60 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center shrink-0`}>
        <img
          src={service.badgeUrl}
          alt={service.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover rounded-full"
        />
      </div>
    );
  };

  return (
    <section
      id="services"
      className="relative py-24 bg-[#140728] text-white overflow-hidden border-t border-purple-900/30"
    >
      {/* Ambient background glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-purple-600/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header matching Screenshot 1 */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            id="services-sublabel"
            className="text-sm font-extrabold tracking-widest text-purple-300 uppercase inline-block mb-3"
          >
            MY SERVICES
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Here's How Can I Help you!
          </h2>
          <p className="mt-4 text-base sm:text-lg text-purple-200/80">
            Comprehensive digital marketing and website solutions engineered to scale your audience and convert visitors.
          </p>
        </div>

        {/* 6 Service Cards in a 3x2 grid matching Screenshot 1 & 5 */}
        <div
          id="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16"
        >
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => setSelectedService(service)}
              className="group relative rounded-3xl bg-[#080211]/90 border border-purple-800/40 hover:border-pink-500/60 p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-purple-950/80 cursor-pointer overflow-hidden"
            >
              {/* Subtle top card glow on hover */}
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-pink-500/10 rounded-full blur-2xl group-hover:bg-pink-500/20 transition-all pointer-events-none" />

              {/* Badge Icon at Top */}
              <div className="mb-6 flex justify-center">
                {renderBadge(service)}
              </div>

              {/* Service Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-pink-200 transition-colors">
                {service.title}
              </h3>

              {/* Service Description matching screenshot 1 */}
              <p className="text-sm sm:text-base text-neutral-300/90 leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner with "Connect with Me" matching screenshot 1 & 5 */}
        <div
          id="services-connect-banner"
          className="relative rounded-2xl overflow-hidden p-6 sm:p-8 bg-gradient-to-r from-[#9333ea]/30 via-[#db2777]/30 to-[#9333ea]/30 border border-pink-500/30 backdrop-blur-md shadow-2xl flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Ready to grow your brand online?
            </h3>
            <p className="text-sm text-purple-200/90">
              Get custom recommendations and a complimentary growth audit for your business.
            </p>
          </div>

          <button
            id="services-banner-connect-btn"
            onClick={() => onOpenContact()}
            className="px-8 py-3.5 rounded-xl font-bold text-white text-base bg-gradient-to-r from-[#e11d48] via-[#db2777] to-[#7c3aed] hover:from-[#be123c] hover:to-[#6d28d9] shadow-lg shadow-pink-950/50 hover:shadow-pink-600/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2.5 whitespace-nowrap cursor-pointer"
          >
            <ArrowRightCircle className="w-5 h-5 text-white" />
            <span>Connect with Me</span>
          </button>
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          id="service-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div
            id="service-detail-modal-container"
            className="relative w-full max-w-lg rounded-3xl bg-[#130728] border border-purple-700/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prominent Cross Button to leave current screen */}
            <button
              id="close-service-modal-btn"
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
              aria-label="Close service details"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 shrink-0">
                {renderBadge(selectedService)}
              </div>
              <div>
                <span className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                  Service In-Depth
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-purple-200/90 mb-6 leading-relaxed">
              {selectedService.description}
            </p>

            {/* Key Inclusions */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-purple-300 uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-pink-400" />
                Key Inclusions & Features
              </h4>
              <ul className="space-y-2">
                {selectedService.details.features.map((feat, i) => (
                  <li key={i} className="text-xs sm:text-sm text-neutral-200 flex items-start gap-2">
                    <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline & Deliverables */}
            <div className="grid grid-cols-2 gap-3 mb-8 p-3.5 rounded-xl bg-purple-950/40 border border-purple-800/40 text-xs">
              <div>
                <span className="text-purple-400 font-semibold block flex items-center gap-1 mb-1">
                  <Clock className="w-3.5 h-3.5" /> Estimated Turnaround
                </span>
                <span className="text-white font-medium">
                  {selectedService.details.timeline}
                </span>
              </div>
              <div>
                <span className="text-purple-400 font-semibold block flex items-center gap-1 mb-1">
                  <Sparkles className="w-3.5 h-3.5" /> Deliverables
                </span>
                <span className="text-white font-medium">
                  {selectedService.details.deliverables[0]}
                </span>
              </div>
            </div>

            {/* Action CTA & Close Button */}
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <button
                type="button"
                id="btn-close-service-modal-bottom"
                onClick={() => setSelectedService(null)}
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-purple-200 hover:text-white bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 text-sm"
              >
                <X className="w-4 h-4 text-pink-400" />
                <span>Close Screen</span>
              </button>
              <button
                id="book-service-now-btn"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenContact(title);
                }}
                className="w-full py-3 rounded-xl font-bold text-white text-sm bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 shadow-lg shadow-pink-900/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>Request {selectedService.title}</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
