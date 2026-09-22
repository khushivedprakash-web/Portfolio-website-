import React, { useState, useEffect } from 'react';
import { ArrowRightCircle, Sparkles, Globe, Search, Award, X, CheckCircle2 } from 'lucide-react';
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
      className="relative py-20 lg:py-28 bg-[#07070a] text-white overflow-hidden border-t border-purple-950/40"
    >
      {/* Subtle background ambiance */}
      <div className="absolute top-1/2 -right-40 w-96 h-96 bg-purple-900/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 bg-pink-900/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center">
          
          {/* Sub-label: "ABOUT ME" */}
          <span
            id="about-label"
            className="text-xs sm:text-sm font-bold tracking-widest text-purple-300 uppercase mb-4 px-3.5 py-1 rounded-full bg-purple-950/60 border border-purple-800/40 inline-block"
          >
            ABOUT ME
          </span>

          {/* Main Heading matching screenshot 2 */}
          <h2
            id="about-heading"
            className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight leading-tight mb-6 max-w-3xl"
          >
            {personalInfo.aboutHeading}
          </h2>

          {/* Description matching screenshot 2 */}
          <p
            id="about-description"
            className="text-base sm:text-lg text-neutral-300 leading-relaxed max-w-3xl mb-8"
          >
            {personalInfo.aboutText}
          </p>

          {/* "Connect with Me" Gradient Button matching screenshot 2 */}
          <div className="w-full sm:w-auto mb-12">
            <button
              id="about-connect-btn"
              onClick={onOpenContact}
              className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-white text-base sm:text-lg bg-gradient-to-r from-[#e11d48] via-[#db2777] to-[#7c3aed] hover:from-[#be123c] hover:to-[#6d28d9] shadow-xl shadow-pink-950/40 hover:shadow-pink-700/30 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-3 cursor-pointer group"
            >
              <ArrowRightCircle className="w-6 h-6 text-white group-hover:translate-x-1 transition-transform" />
              <span>Connect with Me</span>
            </button>
          </div>

          {/* Stat Counters matching screenshot 2 (20+ AI websites, 10+ wordpress websites, 5+ SEO Audits) */}
          <div
            id="about-stats-grid"
            className="grid grid-cols-3 gap-6 sm:gap-12 pt-8 border-t border-neutral-800/80 w-full max-w-2xl mx-auto"
          >
            {statsData.map((stat, idx) => (
              <div
                key={idx}
                onClick={() => setSelectedStat(stat)}
                className="flex flex-col cursor-pointer group hover:-translate-y-1 transition-transform items-center text-center"
                title="Click to view details"
              >
                <div className="flex items-baseline gap-1">
                  <span className="text-3xl sm:text-5xl font-extrabold text-white group-hover:text-pink-400 tracking-tight transition-colors">
                    {stat.value}
                  </span>
                </div>
                <span className="text-xs sm:text-sm font-medium text-neutral-400 group-hover:text-neutral-200 mt-1 capitalize leading-snug transition-colors">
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedStat(null)}
        >
          <div
            id="stat-detail-modal-screen"
            className="relative w-full max-w-md rounded-3xl bg-[#14062a] border-2 border-purple-600/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 text-left overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prominent Cross Button to leave current screen */}
            <button
              id="close-stat-modal-btn"
              onClick={() => setSelectedStat(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
              aria-label="Close milestone screen"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
            </button>

            <div className="flex items-center gap-3.5 mb-6 pr-14">
              <div className="w-12 h-12 rounded-2xl bg-pink-900/60 border border-pink-500/50 flex items-center justify-center text-pink-300 shrink-0 shadow-lg">
                <Sparkles className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-bold text-pink-400 uppercase tracking-widest block mb-0.5">
                  Portfolio Track Record
                </span>
                <h3 className="text-2xl font-black text-white leading-tight">
                  {selectedStat.value} {selectedStat.label}
                </h3>
              </div>
            </div>

            <div className="rounded-2xl bg-[#1c0838] border border-purple-800/60 p-5 mb-6">
              <p className="text-xs font-semibold text-purple-200 uppercase tracking-wider mb-2">
                Milestone Overview
              </p>
              <p className="text-sm text-neutral-200 leading-relaxed mb-4">
                {selectedStat.label.includes('AI')
                  ? 'Delivered modern generative AI solutions, automated customer workflows, and interactive web tools tailored for client revenue acceleration.'
                  : selectedStat.label.includes('wordpress')
                  ? 'Engineered responsive custom WordPress websites, WooCommerce portals, and conversion-optimized storefronts with blazing load speeds.'
                  : 'Executed deep technical SEO audits, site speed optimization, keyword clustering, and backlink authority roadmaps.'}
              </p>
              <div className="flex items-center gap-2 text-xs text-pink-300 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verified client deliverables & results</span>
              </div>
            </div>

            {/* Action buttons with Bottom Close Screen cross button */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                id="btn-close-stat-modal-bottom"
                onClick={() => setSelectedStat(null)}
                className="w-full py-3 rounded-xl font-semibold text-white bg-purple-950/90 hover:bg-pink-600 border border-purple-700/60 hover:border-pink-500 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm shadow-lg"
              >
                <X className="w-4 h-4 text-pink-300" />
                <span>Close Screen</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
