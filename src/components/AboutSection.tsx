import React, { useState, useEffect } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  Globe,
  Search,
  X,
  CheckCircle2,
} from 'lucide-react';
import { personalInfo, portfolioImages, statsData } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenContact: () => void;
}

const statIconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  Sparkles,
  Globe,
  Search,
};

const aboutParagraphs = [
  'I am a results-driven Digital Marketing Professional with a passion for building strong online brands and driving digital growth. My expertise includes Search Engine Optimization (SEO), Social Media Marketing, Content Marketing, Keyword Research, AI-Powered Marketing, and Search Visibility Optimization.',
  'I focus on developing effective marketing strategies, improving online visibility, creating engaging content, and managing digital campaigns across multiple platforms. I believe in combining creativity, analytical thinking, and data-driven insights to achieve meaningful business results.',
  'My approach is centred on innovation, continuous improvement, and delivering digital marketing solutions that help businesses reach the right audience, strengthen their brand presence, and grow sustainably.',
];

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const [selectedStat, setSelectedStat] = useState<(typeof statsData)[0] | null>(null);

  useEffect(() => {
    if (!selectedStat) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStat(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStat]);

  const getStatDescription = (label: string) => {
    const normalized = label.toLowerCase();
    if (normalized.includes('ai')) {
      return 'Delivered modern generative AI solutions, automated customer workflows, and interactive web tools tailored for client revenue acceleration.';
    }
    if (normalized.includes('wordpress')) {
      return 'Engineered responsive custom WordPress websites, WooCommerce portals, and conversion-optimized storefronts with blazing load speeds.';
    }
    return 'Executed deep technical SEO audits, site speed optimization, keyword clustering, and backlink authority roadmaps.';
  };

  return (
    <section
      id="about"
      className="relative py-20 sm:py-24 lg:py-32 bg-gradient-to-b from-[#050B0D] via-[#071C1D] to-[#050B0D] text-white overflow-x-hidden border-t border-[#063C38]/80"
    >
      {/* Subtle radial emerald ambience */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-1/4 w-[28rem] h-[28rem] rounded-full bg-[#063C38]/30 blur-[130px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 right-0 w-[24rem] h-[24rem] rounded-full bg-[#092B2B]/45 blur-[120px]"
      />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-10 relative z-10">
        {/* Two-column editorial layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: Portrait Image Frame */}
          <div className="lg:col-span-5 flex justify-center lg:justify-start">
            <div className="relative w-full max-w-[380px] sm:max-w-[420px] lg:max-w-none group">
              {/* Restrained emerald halo behind portrait */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[2rem] bg-gradient-to-br from-[#063C38]/55 via-[#092B2B]/25 to-transparent blur-2xl opacity-75 group-hover:opacity-100 transition-opacity duration-500"
              />

              {/* Architectural corner accents */}
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -top-2.5 -left-2.5 w-8 h-8 border-t-2 border-l-2 border-[#D7FF4F]/45 rounded-tl-xl pointer-events-none"
              />
              <span
                aria-hidden="true"
                className="hidden sm:block absolute -bottom-2.5 -right-2.5 w-8 h-8 border-b-2 border-r-2 border-[#D7FF4F]/45 rounded-br-xl pointer-events-none"
              />

              {/* Portrait Card */}
              <div className="relative rounded-3xl overflow-hidden bg-[#050B0D] border border-[#063C38] shadow-2xl shadow-black/60 aspect-[4/5]">
                <img
                  src={portfolioImages.about}
                  alt={personalInfo.fullName}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                />
                {/* Soft bottom vignette for natural integration */}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#050B0D]/90 via-[#050B0D]/10 to-transparent"
                />

                {/* Minimal glass nameplate */}
                <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 rounded-2xl bg-[#050B0D]/65 backdrop-blur-md border border-white/10 px-4 py-3.5 flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm sm:text-base font-bold text-white truncate leading-snug">
                      {personalInfo.fullName}
                    </p>
                    <p className="text-xs text-[#A6ADAD] truncate mt-0.5">
                      Digital Marketing Professional &middot; {personalInfo.location}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="w-2.5 h-2.5 rounded-full bg-[#D7FF4F] shrink-0 shadow-[0_0_10px_rgba(215,255,79,0.55)]"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Copy & CTA */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            {/* Eyebrow Label */}
            <div className="flex items-center gap-3 mb-5">
              <span aria-hidden="true" className="w-8 h-[2px] bg-[#D7FF4F] rounded-full" />
              <span
                id="about-label"
                className="text-xs sm:text-[13px] font-bold tracking-[0.22em] text-[#D7FF4F] uppercase"
              >
                ABOUT ME
              </span>
            </div>

            {/* Bold Balanced Heading */}
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-5xl font-extrabold text-white tracking-[-0.025em] leading-[1.12] mb-7 max-w-2xl"
            >
              Turning Digital Strategies Into{' '}
              <span className="text-[#D7FF4F]">Meaningful Growth</span>
            </h2>

            {/* Structured Readable Copy */}
            <div
              id="about-description"
              className="space-y-4 sm:space-y-5 text-[15px] sm:text-base lg:text-[17px] text-[#A6ADAD] leading-[1.78] max-w-2xl mb-9"
            >
              {aboutParagraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>

            {/* Primary CTA Button */}
            <div className="w-full sm:w-auto flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
              <button
                id="about-connect-btn"
                type="button"
                onClick={onOpenContact}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-[#050B0D] text-sm sm:text-base bg-[#D7FF4F] hover:bg-[#c6ef38] shadow-lg shadow-black/40 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer group"
              >
                <span>Connect with Me</span>
                <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 text-[#050B0D] transition-transform duration-200 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Grid */}
        <div
          id="about-stats-grid"
          className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 lg:gap-6 mt-14 sm:mt-16 lg:mt-20 pt-10 lg:pt-12 border-t border-[#063C38]/80"
        >
          {statsData.map((stat, idx) => {
            const IconComponent = statIconMap[stat.iconName] || Sparkles;
            return (
              <button
                key={idx}
                type="button"
                onClick={() => setSelectedStat(stat)}
                className="group relative text-left rounded-2xl bg-[#092B2B]/30 backdrop-blur-sm border border-[#063C38] hover:border-[#D7FF4F]/45 hover:bg-[#092B2B]/55 p-6 sm:p-7 transition-all duration-300 hover:-translate-y-1 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D7FF4F]/60"
                title="Click to view details"
              >
                <div className="flex items-start justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-[#063C38]/70 border border-[#D7FF4F]/20 flex items-center justify-center text-[#D7FF4F] group-hover:bg-[#D7FF4F] group-hover:text-[#050B0D] transition-colors duration-300">
                    <IconComponent className="w-5 h-5" />
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#A6ADAD]/60 group-hover:text-[#D7FF4F] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all duration-200" />
                </div>

                <div className="flex items-baseline gap-1 mb-1.5">
                  <span className="text-4xl sm:text-5xl font-extrabold text-white group-hover:text-[#D7FF4F] tracking-[-0.03em] leading-none transition-colors duration-200 tabular-nums">
                    {stat.value}
                  </span>
                </div>

                <span className="block text-sm sm:text-[15px] font-medium text-[#A6ADAD] group-hover:text-white leading-snug transition-colors duration-200">
                  {stat.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Interactive Stat Detail Modal Screen */}
      {selectedStat && (
        <div
          id="stat-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedStat(null)}
        >
          <div
            id="stat-detail-modal-screen"
            className="relative w-full max-w-md rounded-3xl bg-[#092B2B] border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/70 text-left overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-stat-modal-btn"
              type="button"
              onClick={() => setSelectedStat(null)}
              className="absolute top-4 right-4 z-40 w-10 h-10 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/20 hover:border-[#D7FF4F] shadow-xl transition-all duration-200 hover:scale-105 active:scale-95 cursor-pointer"
              aria-label="Close milestone screen"
              title="Close (Esc)"
            >
              <X className="w-4 h-4 transition-colors" />
            </button>

            <div className="flex items-center gap-3.5 mb-6 pr-12">
              <div className="w-12 h-12 rounded-2xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shrink-0 shadow-lg">
                {(() => {
                  const ModalIcon = statIconMap[selectedStat.iconName] || Sparkles;
                  return <ModalIcon className="w-6 h-6" />;
                })()}
              </div>
              <div>
                <span className="text-xs font-bold text-[#D7FF4F] uppercase tracking-widest block mb-0.5">
                  Portfolio Track Record
                </span>
                <h3 className="text-2xl font-extrabold text-white leading-tight">
                  {selectedStat.value} {selectedStat.label}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl bg-[#050B0D]/80 border border-[#063C38] p-5 mb-6">
              <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider mb-2">
                Milestone Overview
              </p>
              <p className="text-sm text-[#A6ADAD] leading-relaxed mb-4">
                {getStatDescription(selectedStat.label)}
              </p>
              <div className="flex items-center gap-2 text-xs text-white font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#D7FF4F] shrink-0" />
                <span>Verified client deliverables &amp; results</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                id="btn-close-stat-modal-bottom"
                onClick={() => setSelectedStat(null)}
                className="w-full py-3 rounded-xl font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/20 hover:border-[#D7FF4F] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm shadow-lg"
              >
                <X className="w-4 h-4 text-[#D7FF4F]" />
                <span>Close Screen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
