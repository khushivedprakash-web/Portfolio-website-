import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { certificatesData, CertificateItem } from '../data/toolsAndCertificatesData';

export const CertificatesSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCert(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCert]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? certificatesData.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= certificatesData.length - 1 ? 0 : prev + 1));
  };

  const renderHubSpotLogo = () => (
    <div className="flex items-center gap-1.5 select-none">
      <span className="font-extrabold text-sm sm:text-base text-neutral-900 tracking-tight flex items-center">
        HubSp
        <span className="relative inline-flex items-center justify-center w-3 h-3 mx-[1px]">
          <span className="w-2.5 h-2.5 rounded-full border-[1.8px] border-[#ff7a59]" />
          <span className="absolute -top-[3px] w-[1.5px] h-[3px] bg-[#ff7a59]" />
          <span className="absolute -right-[3px] w-[3px] h-[1.5px] bg-[#ff7a59]" />
        </span>
        t
      </span>
      <span className="text-xs sm:text-sm font-light text-neutral-600 tracking-wide">
        Academy
      </span>
    </div>
  );

  const renderBadge = (badgeType: CertificateItem['badgeType']) => {
    switch (badgeType) {
      case 'aeo':
        return (
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm">
            <svg className="w-6 h-6 text-[#f97316]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <circle cx="12" cy="12" r="3" />
              <path d="M12 2v3m0 14v3M2 12h3m14 0h3" />
              <path d="M5 5l2.5 2.5m9 9L19 19M19 5l-2.5 2.5m-9 9L5 19" />
            </svg>
          </div>
        );
      case 'social':
        return (
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm">
            <svg className="w-6 h-6 text-[#fb923c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
              <circle cx="9" cy="7" r="4" />
              <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
              <path d="M16 3.13a4 4 0 0 1 0 7.75" />
            </svg>
          </div>
        );
      case 'digital':
        return (
          <div className="w-12 h-12 rounded-full bg-orange-100 flex items-center justify-center border border-orange-200 shadow-sm">
            <svg className="w-6 h-6 text-[#ea580c]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="2" y="2" width="20" height="20" rx="5" />
              <path d="M10 9l5 3-5 3V9z" fill="currentColor" />
              <circle cx="17" cy="7" r="1.5" fill="currentColor" />
            </svg>
          </div>
        );
    }
  };

  return (
    <section
      id="certificates"
      className="relative py-20 sm:py-28 bg-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Background ambient emerald glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[820px] h-[350px] bg-[#063C38]/35 blur-[150px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header: Title flanked by horizontal rules */}
        <div className="flex items-center justify-center mb-12 sm:mb-16">
          <div className="flex-grow h-[1.5px] bg-[#063C38] max-w-sm sm:max-w-md" />
          <h2
            id="certificates-heading"
            className="px-6 sm:px-10 text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight text-center"
          >
            Certificates
          </h2>
          <div className="flex-grow h-[1.5px] bg-[#063C38] max-w-sm sm:max-w-md" />
        </div>

        {/* Carousel Container */}
        <div className="relative group">
          
          {/* Previous Arrow Button */}
          <button
            id="cert-carousel-prev-btn"
            onClick={prevSlide}
            className="absolute -left-2 sm:-left-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#050B0D]/90 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center shadow-xl border border-white/25 hover:border-[#D7FF4F] transition-all hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Previous certificate"
          >
            <ChevronLeft className="w-6 h-6 stroke-[3]" />
          </button>

          {/* Next Arrow Button */}
          <button
            id="cert-carousel-next-btn"
            onClick={nextSlide}
            className="absolute -right-2 sm:-right-5 top-1/2 -translate-y-1/2 z-30 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#050B0D]/90 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center shadow-xl border border-white/25 hover:border-[#D7FF4F] transition-all hover:scale-110 active:scale-95 cursor-pointer"
            aria-label="Next certificate"
          >
            <ChevronRight className="w-6 h-6 stroke-[3]" />
          </button>

          {/* Certificates Grid */}
          <div className="overflow-hidden px-1 py-4">
            <div
              id="certificates-track"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch"
            >
              {certificatesData.map((cert) => (
                <div
                  key={cert.id}
                  id={`certificate-card-${cert.id}`}
                  onClick={() => setSelectedCert(cert)}
                  className="group relative flex flex-col bg-white text-neutral-900 rounded-xl overflow-hidden shadow-2xl shadow-black/70 border border-[#063C38] hover:border-[#D7FF4F] transition-all duration-300 cursor-pointer transform hover:-translate-y-1.5"
                >
                  {/* Certificate Image Element */}
                  <div className="relative w-full aspect-[4/3] bg-white flex items-center justify-center p-2.5 sm:p-3 overflow-hidden">
                    <img
                      id={`certificate-img-${cert.id}`}
                      src={cert.certificateImageUrl}
                      alt={`${cert.title} Certificate`}
                      className="w-full h-full object-contain rounded-lg shadow-sm transition-transform duration-300 group-hover:scale-[1.02]"
                      loading="lazy"
                    />
                  </div>

                  {/* Card bottom bar */}
                  <div className="px-5 py-3.5 bg-[#092B2B] border-t border-[#063C38] flex items-center justify-between gap-2">
                    <div className="overflow-hidden">
                      <h3 className="text-base font-bold text-white truncate group-hover:text-[#D7FF4F] transition-colors">
                        {cert.title}
                      </h3>
                      <p className="text-xs text-[#A6ADAD] font-medium truncate">
                        {cert.recipient} • {cert.issuer}
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#D7FF4F] bg-[#063C38] border border-[#D7FF4F]/30 px-2.5 py-0.5 rounded-full shrink-0">
                      Verified
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {certificatesData.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx ? 'w-7 bg-[#D7FF4F]' : 'w-2.5 bg-[#063C38] hover:bg-[#092B2B]'
                }`}
                aria-label={`Go to certificate slide ${dotIdx + 1}`}
              />
            ))}
          </div>

        </div>

      </div>

      {/* High-Resolution Certificate Inspection Modal */}
      {selectedCert && (
        <div
          id="certificate-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setSelectedCert(null)}
        >
          <div
            id="certificate-modal-container"
            className="relative w-full max-w-2xl max-h-[92vh] flex flex-col rounded-2xl bg-white text-neutral-900 shadow-2xl border-2 border-[#063C38] text-left my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-cert-modal-btn"
              onClick={() => setSelectedCert(null)}
              className="absolute top-4 right-4 z-30 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-[#063C38] hover:border-[#D7FF4F] shadow-md transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
              aria-label="Close certificate inspection"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 transition-colors" />
            </button>

            <div className="overflow-y-auto p-6 sm:p-8 flex-1">
              <div className="flex items-center justify-between mb-6 pr-12">
                <div className="flex items-center gap-3">
                  {renderBadge(selectedCert.badgeType)}
                  <div>
                    <span className="text-xs font-bold text-[#ff7a59] uppercase tracking-wider block">
                      Official HubSpot Academy Certificate
                    </span>
                    <h3 className="text-2xl sm:text-3xl font-bold text-neutral-900">
                      {selectedCert.title}
                    </h3>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-orange-50/70 border border-orange-200/80 mb-6">
                <p className="text-xs text-neutral-500 uppercase font-semibold">
                  Certified Professional
                </p>
                <p className="text-xl font-bold text-neutral-900 mt-0.5">
                  {selectedCert.recipient}
                </p>
              </div>

              <p className="text-sm text-neutral-700 leading-relaxed mb-4 font-normal">
                {selectedCert.description}
              </p>

              {selectedCert.certificateImageUrl && (
                <div className="mb-6 rounded-xl overflow-hidden border border-neutral-200 shadow-sm bg-neutral-50 group/img relative flex items-center justify-center">
                  <img
                    src={selectedCert.certificateImageUrl}
                    alt={`${selectedCert.title} Official Certificate`}
                    className="w-full h-auto max-h-[50vh] object-contain mx-auto transition-transform duration-300 group-hover/img:scale-[1.02]"
                  />
                </div>
              )}

              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-neutral-200">
                <div className="flex items-center justify-between w-full sm:w-auto gap-4">
                  {renderHubSpotLogo()}
                  <div className="text-right sm:hidden">
                    <p className="text-xs font-semibold text-neutral-900">
                      {selectedCert.validity}
                    </p>
                    <p className="text-[10px] text-neutral-500">
                      CEO Yamini Rangan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                  <button
                    type="button"
                    id="btn-close-cert-modal-bottom"
                    onClick={() => setSelectedCert(null)}
                    className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-semibold text-white bg-[#050B0D] hover:bg-[#092B2B] border border-[#063C38] transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <X className="w-4 h-4 text-[#D7FF4F]" />
                    <span>Close Screen</span>
                  </button>
                  <div className="hidden sm:block text-right">
                    <p className="text-xs font-semibold text-neutral-900">
                      {selectedCert.validity}
                    </p>
                    <p className="text-[10px] text-neutral-500">
                      Authorized by CEO Yamini Rangan
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

    </section>
  );
};
