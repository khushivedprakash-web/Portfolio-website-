import React, { useState } from 'react';
import { Download, Sparkles, Youtube, Instagram, Facebook, Linkedin, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { personalInfo, portfolioImages } from '../data/portfolioData';
import { downloadPdfCv } from '../utils/generatePdfCv';

interface HeroSectionProps {
  onOpenContact: () => void;
  onOpenResume?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenContact, onOpenResume }) => {
  const [downloadStatus, setDownloadStatus] = useState<'idle' | 'downloading' | 'downloaded'>('idle');

  const handleDirectDownload = () => {
    setDownloadStatus('downloading');
    try {
      downloadPdfCv();
      setTimeout(() => {
        setDownloadStatus('downloaded');
        setTimeout(() => {
          setDownloadStatus('idle');
        }, 2500);
      }, 300);
    } catch {
      setDownloadStatus('idle');
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:py-28 overflow-hidden bg-gradient-to-br from-[#050B0D] via-[#050B0D] to-[#092B2B]"
    >
      {/* Subtle emerald & teal radial glows */}
      <div className="absolute top-1/4 -left-24 w-96 h-96 bg-[#063C38]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[34rem] h-[34rem] bg-[#063C38]/35 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_75%_65%_at_60%_-10%,rgba(6,60,56,0.45),rgba(5,11,13,0))] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* "I am khushi" subtitle */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-[#D7FF4F] font-medium tracking-wide italic">
                {personalInfo.heroSubtitle}
              </span>
              <span className="w-8 h-[2px] bg-[#D7FF4F] inline-block align-middle ml-1" />
            </div>

            {/* Main Headline: "DIGITAL MARKETER" */}
            <h1
              id="hero-title"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase mb-6 leading-tight"
            >
              {personalInfo.role}
            </h1>

            {/* Tagline text */}
            <p
              id="hero-description"
              className="text-base sm:text-lg lg:text-xl text-[#A6ADAD] leading-relaxed max-w-2xl mb-10 font-normal"
            >
              {personalInfo.tagline}
            </p>

            {/* Buttons & Socials */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-5 mb-8 w-full sm:w-auto">
              {/* Primary CTA: Direct PDF Download CV button */}
              <button
                id="hero-download-cv-btn"
                onClick={handleDirectDownload}
                className="px-8 py-3.5 rounded-full text-base font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-xl shadow-black/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer min-w-[180px]"
                title="Direct PDF download of Khushi's CV"
              >
                {downloadStatus === 'downloading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-[#050B0D] border-t-transparent rounded-full animate-spin" />
                    <span>Downloading PDF...</span>
                  </>
                ) : downloadStatus === 'downloaded' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-[#063C38]" />
                    <span>PDF Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    <span>Download CV (PDF)</span>
                  </>
                )}
              </button>

              {/* Secondary CTA: Hire Me button */}
              <button
                id="hero-hire-me-btn"
                onClick={onOpenContact}
                className="px-8 py-3.5 rounded-full text-base font-semibold text-white bg-[#092B2B]/60 hover:bg-[#063C38] border border-white/40 hover:border-[#D7FF4F] hover:text-[#D7FF4F] shadow-xl shadow-black/40 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-w-[140px]"
              >
                <span>Hire Me</span>
                <Sparkles className="w-4 h-4 text-[#D7FF4F]" />
              </button>

              {/* Social Icons */}
              <div className="flex items-center gap-3 pt-2 sm:pt-0">
                <a
                  href={personalInfo.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-fb"
                  className="w-11 h-11 rounded-full bg-[#092B2B]/80 hover:bg-[#D7FF4F] border border-[#063C38] hover:border-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-yt"
                  className="w-11 h-11 rounded-full bg-[#092B2B]/80 hover:bg-[#D7FF4F] border border-[#063C38] hover:border-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-ig"
                  className="w-11 h-11 rounded-full bg-[#092B2B]/80 hover:bg-[#D7FF4F] border border-[#063C38] hover:border-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-li"
                  className="w-11 h-11 rounded-full bg-[#092B2B]/80 hover:bg-[#D7FF4F] border border-[#063C38] hover:border-[#D7FF4F] text-white hover:text-[#050B0D] flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Micro Highlights */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-[#A6ADAD] pt-4 border-t border-[#063C38]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D7FF4F]" />
                20+ AI Websites Built
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#D7FF4F]" />
                WordPress Development
              </span>
            </div>
          </div>

          {/* Right Column: Hero Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Backing Ambient Glow */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-[#063C38]/70 via-[#092B2B]/60 to-[#D7FF4F]/20 rounded-3xl blur-xl pointer-events-none" />
              
              {/* Portrait Container */}
              <div className="relative rounded-2xl overflow-hidden border border-[#063C38] bg-[#092B2B] shadow-2xl shadow-black/70 aspect-[3/4]">
                <img
                  src={portfolioImages.hero}
                  alt="Khushi - Digital Marketer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B0D] via-transparent to-transparent opacity-70 pointer-events-none" />

                {/* Floating Tag Bottom Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#050B0D]/90 border border-[#063C38] backdrop-blur-md flex items-center justify-between shadow-lg">
                  <div>
                    <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider">
                      Available for Projects
                    </p>
                    <p className="text-sm font-bold text-white">
                      Digital Growth Specialist
                    </p>
                  </div>
                  <button
                    onClick={onOpenContact}
                    className="w-9 h-9 rounded-full bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] flex items-center justify-center transition-colors cursor-pointer"
                    aria-label="Connect"
                  >
                    <ArrowUpRight className="w-4 h-4 stroke-[2.5]" />
                  </button>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
