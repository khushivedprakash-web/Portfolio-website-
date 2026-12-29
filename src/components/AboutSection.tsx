import React, { useState, useEffect } from 'react';
import { ArrowRightCircle, Sparkles, X, CheckCircle2 } from 'lucide-react';
import { personalInfo, statsData } from '../data/portfolioData';

interface AboutSectionProps {
  onOpenContact: () => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact }) => {
  const [selectedStat, setSelectedStat] = useState<typeof statsData[0] | null>(null);

  useEffect(() => {
    if (!selectedStat) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedStat(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedStat]);

  return (
    <section
      id="about"
      className="relative py-20 lg:py-28 bg-gradient-to-b from-[#092B2B]/70 via-[#071B1C] to-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Subtle emerald radial glow */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-[#063C38]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-[#092B2B]/50 rounded-full blur-[110px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Sub-label: "ABOUT ME" */}
          <span
            id="about-label"
            className="text-xs sm:text-sm font-bold tracking-widest text-[#D7FF4F] uppercase mb-4 px-3.5 py-1 rounded-full bg-[#063C38]/60 border border-[#D7FF4F]/30 inline-block"
          >
            ABOUT ME
          </span>

          {/* Main Heading */}
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6 max-w-3xl"
          >
            {personalInfo.aboutHeading}
          </h2>

          {/* Description */}
          <p
            id="about-description"
            className="text-base sm:text-lg text-[#A6ADAD] leading-relaxed max-w-3xl mb-8"
          >
            {personalInfo.aboutText}
          </p>

          {/* "Connect with Me" Primary CTA */}
          <div className="w-full sm:w-auto mb-12">
            <button
              id="about-connect-btn"
              onClick={onOpenContact}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-[#050B0D] text-base sm:text-lg bg-[#D7FF4F] hover:bg-[#c5f035] shadow-xl shadow-black/40 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <ArrowRightCircle className="w-6 h-6 text-[#050B0D] group-hover:translate-x-1 transition-transform" />
              <span>Connect with Me</span>
            </button>
          </div>

          {/* Stat Counters */}
          <div
            id="about-stats-grid"
            className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-[#063C38] w-full max-w-2xl mx-auto"
          >
            {statsData.map((stat, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedStat(stat)}
                className="flex flex-col cursor-pointer group hover:-translate-y-1 transition-transform items-center text-center"
                title="Click to view details"
              >
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-5xl font-extrabold text-white group-hover:text-[#D7FF4F] tracking-tight transition-colors tabular-nums">
                    {stat.value}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-[#A6ADAD] group-hover:text-white mt-1 capitalize leading-snug transition-colors">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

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
              onClick={() => setSelectedStat(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
              aria-label="Close milestone screen"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 transition-colors" />
            </button>

            <div className="flex items-center gap-3.5 mb-6 pr-14">
              <div className="w-12 h-12 rounded-2xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-[#D7FF4F] uppercase tracking-widest block mb-0.5">
                  Portfolio Track Record
                </span>
                <h3 className="text-2xl font-black text-white leading-tight">
                  {selectedStat.value} {selectedStat.label}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl bg-[#050B0D]/80 border border-[#063C38] p-5 mb-6">
              <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider mb-2">
                Milestone Overview
              </p>
              <p className="text-sm text-[#A6ADAD] leading-relaxed mb-4">
                {selectedStat.label.includes('AI')
                  ? 'Delivered modern generative AI solutions, automated customer workflows, and interactive web tools tailored for client revenue acceleration.'
                  : selectedStat.label.includes('wordpress')
                  ? 'Engineered responsive custom WordPress websites, WooCommerce portals, and conversion-optimized storefronts with blazing load speeds.'
                  : 'Executed deep technical SEO audits, site speed optimization, keyword clustering, and backlink authority roadmaps.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-white font-semibold">
                <CheckCircle2 className="w-4 h-4 text-[#D7FF4F] shrink-0" />
                <span>Verified client deliverables &amp; results</span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                id="btn-close-stat-modal-bottom"
                onClick={() => setSelectedStat(null)}
                className="w-full py-3 rounded-xl font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm shadow-lg"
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
