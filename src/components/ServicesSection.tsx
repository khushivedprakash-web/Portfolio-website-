import React, { useState, useEffect } from 'react';
import { 
  ArrowRightCircle, 
  ChevronRight, 
  Check, 
  Clock, 
  Layers, 
  X,
  Sparkles
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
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

  const renderBadge = (service: ServiceItem, sizeClass: string = "w-24 h-24") => {
    return (
      <div className={`${sizeClass} rounded-full p-1 bg-gradient-to-tr from-[#063C38] via-[#092B2B] to-[#D7FF4F]/50 shadow-xl shadow-black/50 group-hover:scale-105 transition-transform duration-300 flex items-center justify-center shrink-0`}>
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
      className="relative py-24 bg-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Ambient emerald glow */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-3/4 h-72 bg-[#063C38]/30 rounded-full blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span
            id="services-sublabel"
            className="text-sm font-extrabold tracking-widest text-[#D7FF4F] uppercase inline-block mb-3"
          >
            MY SERVICES
          </span>
          <h2
            id="services-heading"
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Here's How Can I Help you!
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A6ADAD]">
            Comprehensive digital marketing and website solutions engineered to scale your audience and convert visitors.
          </p>
        </div>

        {/* 6 Service Cards in a 3x2 grid */}
        <div
          id="services-grid"
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 mb-16"
        >
          {servicesData.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              onClick={() => setSelectedService(service)}
              className="group relative rounded-3xl bg-gradient-to-b from-[#092B2B]/55 to-[#050B0D] border border-[#063C38] hover:border-[#D7FF4F]/60 p-8 flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/70 cursor-pointer overflow-hidden"
            >
              {/* Subtle top emerald glow on hover */}
              <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-48 h-48 bg-[#063C38]/40 rounded-full blur-2xl group-hover:bg-[#D7FF4F]/10 transition-all pointer-events-none" />

              {/* Badge Icon at Top */}
              <div className="mb-6 flex justify-center">
                {renderBadge(service)}
              </div>

              {/* Service Title */}
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight group-hover:text-[#D7FF4F] transition-colors">
                {service.title}
              </h3>

              {/* Service Description */}
              <p className="text-sm sm:text-base text-[#A6ADAD] leading-relaxed flex-grow">
                {service.description}
              </p>
            </div>
          ))}
        </div>

        {/* Bottom Banner with "Connect with Me" */}
        <div
          id="services-connect-banner"
          className="relative rounded-2xl overflow-hidden p-6 sm:p-8 bg-gradient-to-r from-[#092B2B] via-[#063C38] to-[#092B2B] border border-[#D7FF4F]/25 backdrop-blur-md shadow-2xl shadow-black/50 flex flex-col sm:flex-row items-center justify-between gap-6"
        >
          <div>
            <h3 className="text-xl sm:text-2xl font-bold text-white mb-1">
              Ready to grow your brand online?
            </h3>
            <p className="text-sm text-[#A6ADAD]">
              Get custom recommendations and a complimentary growth audit for your business.
            </p>
          </div>

          <button
            id="services-banner-connect-btn"
            onClick={() => onOpenContact()}
            className="px-8 py-3.5 rounded-xl font-bold text-[#050B0D] text-base bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg shadow-black/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2.5 whitespace-nowrap cursor-pointer"
          >
            <ArrowRightCircle className="w-5 h-5 text-[#050B0D]" />
            <span>Connect with Me</span>
          </button>
        </div>

      </div>

      {/* Service Details Modal */}
      {selectedService && (
        <div
          id="service-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedService(null)}
        >
          <div
            id="service-detail-modal-container"
            className="relative w-full max-w-lg rounded-3xl bg-[#092B2B] border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/70 overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-service-modal-btn"
              onClick={() => setSelectedService(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
              aria-label="Close service details"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 transition-colors" />
            </button>

            {/* Modal Header */}
            <div className="flex items-center gap-4 mb-6 pr-12">
              <div className="w-16 h-16 shrink-0">
                {renderBadge(selectedService, "w-16 h-16")}
              </div>
              <div>
                <span className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider">
                  Service In-Depth
                </span>
                <h3 className="text-xl sm:text-2xl font-bold text-white">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-[#A6ADAD] mb-6 leading-relaxed">
              {selectedService.description}
            </p>

            {/* Key Inclusions */}
            <div className="mb-6">
              <h4 className="text-xs font-bold text-[#D7FF4F] uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-[#D7FF4F]" />
                Key Inclusions &amp; Features
              </h4>
              <ul className="space-y-2">
                {selectedService.details.features.map((feat, i) => (
                  <li key={i} className="text-xs sm:text-sm text-white flex items-start gap-2">
                    <Check className="w-4 h-4 text-[#D7FF4F] shrink-0 mt-0.5" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Timeline & Deliverables */}
            <div className="grid grid-cols-2 gap-3 mb-8 p-3.5 rounded-xl bg-[#050B0D]/80 border border-[#063C38] text-xs">
              <div>
                <span className="text-[#D7FF4F] font-semibold flex items-center gap-1 mb-1">
                  <Clock className="w-3.5 h-3.5" /> Estimated Turnaround
                </span>
                <span className="text-white font-medium">
                  {selectedService.details.timeline}
                </span>
              </div>
              <div>
                <span className="text-[#D7FF4F] font-semibold flex items-center gap-1 mb-1">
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
                className="w-full sm:w-auto px-5 py-3 rounded-xl font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95 text-sm"
              >
                <X className="w-4 h-4 text-[#D7FF4F]" />
                <span>Close Screen</span>
              </button>
              <button
                id="book-service-now-btn"
                onClick={() => {
                  const title = selectedService.title;
                  setSelectedService(null);
                  onOpenContact(title);
                }}
                className="w-full py-3 rounded-xl font-bold text-[#050B0D] text-sm bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg shadow-black/40 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95"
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
