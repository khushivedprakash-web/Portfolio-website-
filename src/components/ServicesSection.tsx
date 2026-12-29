import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  ArrowRight,
  ArrowRightCircle,
  ChevronLeft,
  ChevronRight,
  Check,
  Clock,
  Layers,
  X,
  Sparkles,
} from 'lucide-react';
import { servicesData } from '../data/portfolioData';
import { ServiceItem } from '../types';

import wordpressImg from '../assets/images/service_wp_editorial_1798563629429.jpg';
import socialMediaImg from '../assets/images/service_social_editorial_1798563630257.jpg';
import aiWebsiteImg from '../assets/images/service_ai_editorial_1798563629836.jpg';
import seoImg from '../assets/images/service_seo_editorial_1798563630883.jpg';
import contentCreationImg from '../assets/images/service_content_editorial_1798563629821.jpg';
import googleAdsImg from '../assets/images/service_ads_clean_1798563653187.jpg';

interface ServicesSectionProps {
  onOpenContact: (presetService?: string) => void;
}

const serviceVisualMap: Record<string, string> = {
  wordpress: wordpressImg,
  'social-media': socialMediaImg,
  'ai-website': aiWebsiteImg,
  seo: seoImg,
  'content-creation': contentCreationImg,
  'google-ads': googleAdsImg,
};

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onOpenContact }) => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<(HTMLDivElement | null)[]>([]);
  const programmaticScrollRef = useRef(false);
  const scrollTimeoutRef = useRef<number | null>(null);

  const totalServices = servicesData.length;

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

  useEffect(() => {
    return () => {
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  const scrollToIndex = useCallback(
    (index: number) => {
      const clampedIndex = Math.max(0, Math.min(index, totalServices - 1));
      setActiveIndex(clampedIndex);

      const track = trackRef.current;
      const targetCard = cardRefs.current[clampedIndex];
      if (!track || !targetCard) return;

      const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
      const desiredLeft = Math.min(targetCard.offsetLeft - track.offsetLeft, maxScrollLeft);

      programmaticScrollRef.current = true;
      if (scrollTimeoutRef.current !== null) {
        window.clearTimeout(scrollTimeoutRef.current);
      }

      track.scrollTo({
        left: Math.max(0, desiredLeft),
        behavior: 'smooth',
      });

      scrollTimeoutRef.current = window.setTimeout(() => {
        programmaticScrollRef.current = false;
      }, 450);
    },
    [totalServices]
  );

  const handleTrackScroll = useCallback(() => {
    if (programmaticScrollRef.current) return;
    const track = trackRef.current;
    if (!track) return;

    const maxScrollLeft = Math.max(0, track.scrollWidth - track.clientWidth);
    if (maxScrollLeft > 0 && track.scrollLeft >= maxScrollLeft - 4) {
      setActiveIndex(totalServices - 1);
      return;
    }

    const trackOrigin = track.offsetLeft;
    let closestIndex = 0;
    let minDistance = Number.POSITIVE_INFINITY;

    cardRefs.current.forEach((card, idx) => {
      if (!card) return;
      const cardOffset = card.offsetLeft - trackOrigin;
      const distance = Math.abs(track.scrollLeft - cardOffset);
      if (distance < minDistance) {
        minDistance = distance;
        closestIndex = idx;
      }
    });

    setActiveIndex(closestIndex);
  }, [totalServices]);

  const handlePrev = () => {
    if (activeIndex > 0) {
      scrollToIndex(activeIndex - 1);
    }
  };

  const handleNext = () => {
    if (activeIndex < totalServices - 1) {
      scrollToIndex(activeIndex + 1);
    }
  };

  const handleKeyNavigation = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handlePrev();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleNext();
    }
  };

  const getServiceImage = (service: ServiceItem) => serviceVisualMap[service.id] || service.badgeUrl;
  const formatCardNumber = (idx: number) => String(idx + 1).padStart(2, '0');
  const progressPercent = ((activeIndex + 1) / totalServices) * 100;

  return (
    <section
      id="services"
      className="relative py-20 sm:py-24 lg:py-32 bg-[#050B0D] text-white overflow-x-hidden border-t border-[#063C38]"
    >
      {/* Subtle ambient emerald glow */}
      <div
        aria-hidden="true"
        className="absolute top-12 left-1/2 -translate-x-1/2 w-3/4 max-w-4xl h-72 bg-[#063C38]/28 rounded-full blur-[130px] pointer-events-none"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header + Navigation Controls */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl text-left">
            <h2
              id="services-heading"
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-white tracking-[-0.03em] leading-[1.08]"
            >
              My <span className="text-[#D7FF4F]">Services</span>
            </h2>
            <p className="mt-4 text-sm sm:text-base lg:text-lg text-[#A6ADAD] leading-relaxed max-w-xl">
              Here&apos;s how I help brands scale visibility, design high-converting websites, and accelerate digital growth.
            </p>
          </div>

          {/* Non-overlapping Previous & Next Controls */}
          <div className="flex items-center gap-3 self-start md:self-end shrink-0">
            <span className="text-xs sm:text-sm font-semibold tracking-widest text-[#A6ADAD] tabular-nums mr-1.5">
              <span className="text-[#D7FF4F]">{formatCardNumber(activeIndex)}</span>
              <span className="mx-1 text-[#063C38]">/</span>
              {formatCardNumber(totalServices - 1)}
            </span>

            <button
              id="services-carousel-prev"
              type="button"
              onClick={handlePrev}
              disabled={activeIndex === 0}
              aria-label="Previous service"
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 ${
                activeIndex === 0
                  ? 'bg-[#092B2B]/30 border-[#063C38]/60 text-[#A6ADAD]/40 cursor-not-allowed'
                  : 'bg-[#092B2B]/85 border-[#063C38] text-white hover:bg-[#D7FF4F] hover:border-[#D7FF4F] hover:text-[#050B0D] active:scale-95 cursor-pointer'
              }`}
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              id="services-carousel-next"
              type="button"
              onClick={handleNext}
              disabled={activeIndex === totalServices - 1}
              aria-label="Next service"
              className={`w-11 h-11 rounded-full flex items-center justify-center border transition-all duration-200 ${
                activeIndex === totalServices - 1
                  ? 'bg-[#092B2B]/30 border-[#063C38]/60 text-[#A6ADAD]/40 cursor-not-allowed'
                  : 'bg-[#092B2B]/85 border-[#063C38] text-white hover:bg-[#D7FF4F] hover:border-[#D7FF4F] hover:text-[#050B0D] active:scale-95 cursor-pointer'
              }`}
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Image-Based Horizontal Sliding Carousel */}
        <div
          id="services-carousel-region"
          role="region"
          aria-roledescription="carousel"
          aria-label="Digital marketing and web design services"
          tabIndex={0}
          onKeyDown={handleKeyNavigation}
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-[#D7FF4F]/40 rounded-3xl"
        >
          <div
            ref={trackRef}
            id="services-grid"
            onScroll={handleTrackScroll}
            className="flex items-stretch gap-4 sm:gap-5 lg:gap-6 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-5 -mx-1 px-1 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {servicesData.map((service, idx) => {
              const isActive = idx === activeIndex;
              return (
                <article
                  key={service.id}
                  id={`service-card-${service.id}`}
                  ref={(el) => {
                    cardRefs.current[idx] = el;
                  }}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${formatCardNumber(idx)} of ${formatCardNumber(totalServices - 1)}: ${service.title}`}
                  onClick={() => {
                    setActiveIndex(idx);
                    setSelectedService(service);
                  }}
                  className={`group relative shrink-0 snap-start w-[83%] sm:w-[calc((100%-1.25rem)/2)] lg:w-[calc((100%-3rem)/3)] rounded-3xl bg-gradient-to-b from-[#092B2B]/55 via-[#071B1C]/85 to-[#050B0D] border flex flex-col overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-black/75 active:scale-[0.99] cursor-pointer ${
                    isActive
                      ? 'border-[#D7FF4F]/55 shadow-xl shadow-black/50'
                      : 'border-[#063C38] hover:border-[#D7FF4F]/65'
                  }`}
                >
                  {/* Top Editorial Image (approx. 45-50% of card height) */}
                  <div className="relative w-full h-[210px] sm:h-[225px] lg:h-[235px] overflow-hidden bg-[#050B0D] shrink-0">
                    <img
                      src={getServiceImage(service)}
                      alt={service.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />
                    {/* Subtle emerald-to-dark gradient overlay */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#071B1C] via-[#063C38]/20 to-transparent opacity-90"
                    />
                    {/* Crisp hover edge gleam along top */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D7FF4F]/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    />
                  </div>

                  {/* Card Content Body */}
                  <div className="flex-1 flex flex-col p-6 sm:p-7 text-left">
                    {/* Service Number 01–06 */}
                    <span className="text-xs font-bold tracking-[0.2em] text-[#D7FF4F] tabular-nums mb-2.5 block">
                      {formatCardNumber(idx)}
                    </span>

                    {/* Bold White Title */}
                    <h3 className="text-xl sm:text-[22px] font-bold text-white tracking-tight leading-snug mb-3 group-hover:text-[#D7FF4F] transition-colors duration-200">
                      {service.title}
                    </h3>

                    {/* Original Description */}
                    <p className="text-sm sm:text-[15px] text-[#A6ADAD] leading-relaxed line-clamp-4">
                      {service.description}
                    </p>

                    {/* Explore Service Footer */}
                    <div className="mt-auto pt-6">
                      <div className="pt-4 border-t border-[#063C38]/85 flex items-center justify-between text-xs sm:text-sm font-semibold">
                        <span className="text-white/90 group-hover:text-[#D7FF4F] transition-colors duration-200">
                          Explore Service
                        </span>
                        <ArrowRight className="w-4 h-4 text-[#D7FF4F] transition-transform duration-200 group-hover:translate-x-1" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Minimal Neon-Lime Progress Indicator */}
          <div
            id="services-carousel-progress"
            className="mt-5 mb-14 flex flex-col items-center gap-3"
          >
            {/* Interactive 6-step thin track */}
            <div className="relative w-full max-w-xs sm:max-w-sm h-[3px] rounded-full bg-[#063C38]/90 overflow-hidden">
              <div
                aria-hidden="true"
                className="h-full rounded-full bg-[#D7FF4F] shadow-[0_0_10px_rgba(215,255,79,0.5)] transition-all duration-300 ease-out"
                style={{ width: `${progressPercent}%` }}
              />
            </div>

            {/* Minimal clickable step selectors for all 6 cards */}
            <div
              id="services-carousel-dots"
              className="flex items-center justify-center gap-2"
              aria-label="Service slide navigation"
            >
              {servicesData.map((service, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={service.id}
                    id={`services-dot-${idx + 1}`}
                    type="button"
                    onClick={() => scrollToIndex(idx)}
                    aria-label={`Go to service ${formatCardNumber(idx)}: ${service.title}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`px-2 py-1 rounded-md text-[11px] font-bold tracking-wider tabular-nums transition-all duration-200 cursor-pointer ${
                      isActive
                        ? 'text-[#D7FF4F] bg-[#063C38]/65'
                        : 'text-[#A6ADAD]/70 hover:text-white'
                    }`}
                  >
                    {formatCardNumber(idx)}
                  </button>
                );
              })}
            </div>
          </div>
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
            type="button"
            onClick={() => onOpenContact()}
            className="w-full sm:w-auto px-8 py-3.5 rounded-xl font-bold text-[#050B0D] text-base bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg shadow-black/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 whitespace-nowrap cursor-pointer"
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
            className="relative w-full max-w-lg rounded-3xl bg-[#092B2B] border border-[#063C38] shadow-2xl shadow-black/70 overflow-hidden text-left"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Editorial Header Image */}
            <div className="relative w-full h-44 sm:h-52 overflow-hidden bg-[#050B0D]">
              <img
                src={getServiceImage(selectedService)}
                alt={selectedService.title}
                className="w-full h-full object-cover object-center"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#092B2B] via-[#092B2B]/30 to-transparent"
              />
              <button
                id="close-service-modal-btn"
                type="button"
                onClick={() => setSelectedService(null)}
                className="absolute top-4 right-4 z-40 w-10 h-10 rounded-full flex items-center justify-center bg-[#050B0D]/85 backdrop-blur-md hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
                aria-label="Close service details"
                title="Close (Esc)"
              >
                <X className="w-4 h-4 transition-colors" />
              </button>
              <div className="absolute bottom-4 left-6 right-6">
                <span className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider block mb-0.5">
                  Service In-Depth
                </span>
                <h3 className="text-2xl font-bold text-white leading-tight">
                  {selectedService.title}
                </h3>
              </div>
            </div>

            <div className="p-6 sm:p-7">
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
              <div className="grid grid-cols-2 gap-3 mb-7 p-3.5 rounded-xl bg-[#050B0D]/80 border border-[#063C38] text-xs">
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
                  type="button"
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
        </div>
      )}
    </section>
  );
};
