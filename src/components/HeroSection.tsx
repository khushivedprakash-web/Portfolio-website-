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
      className="relative min-h-[92vh] flex items-center pt-28 pb-16 lg:py-28 overflow-hidden bg-[#16082b]"
    >
      {/* Ambient background glows */}
      <div className="absolute top-1/4 -left-20 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-[30rem] h-[30rem] bg-pink-600/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,30,160,0.25),rgba(255,255,255,0))] pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Hero Content */}
          <div className="lg:col-span-7 flex flex-col items-start text-left z-10">
            {/* "I am khushi" subtitle matching screenshot 4 */}
            <div className="inline-flex items-center gap-2 mb-2">
              <span className="font-serif-display text-2xl sm:text-3xl lg:text-4xl text-purple-100 font-medium tracking-wide italic">
                {personalInfo.heroSubtitle}
              </span>
              <span className="w-8 h-[2px] bg-gradient-to-r from-pink-500 to-purple-400 inline-block align-middle ml-1" />
            </div>

            {/* Main Headline: "DIGITAL MARKETER" */}
            <h1
              id="hero-title"
              className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-white uppercase mb-6 leading-tight"
            >
              {personalInfo.role}
            </h1>

            {/* Tagline text matching screenshot 4 */}
            <p
              id="hero-description"
              className="text-base sm:text-lg lg:text-xl text-purple-200/90 leading-relaxed max-w-2xl mb-10 font-normal"
            >
              {personalInfo.tagline}
            </p>

            {/* Buttons & Socials matching screenshot 4 */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 mb-8 w-full sm:w-auto">
              {/* Direct PDF Download CV button */}
              <button
                id="hero-download-cv-btn"
                onClick={handleDirectDownload}
                className="px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#e11d48] via-[#db2777] to-[#c026d3] hover:from-[#be123c] hover:to-[#a21caf] shadow-xl shadow-pink-950/50 hover:shadow-pink-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2.5 cursor-pointer min-w-[180px]"
                title="Direct PDF download of Khushi's CV"
              >
                {downloadStatus === 'downloading' ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Downloading PDF...</span>
                  </>
                ) : downloadStatus === 'downloaded' ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-emerald-300" />
                    <span>PDF Downloaded!</span>
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    <span>Download CV (PDF)</span>
                  </>
                )}
              </button>

              {/* Hire Me button */}
              <button
                id="hero-hire-me-btn"
                onClick={onOpenContact}
                className="px-8 py-3.5 rounded-full text-base font-semibold text-white bg-gradient-to-r from-[#e11d48] via-[#db2777] to-[#c026d3] hover:from-[#be123c] hover:to-[#a21caf] shadow-xl shadow-pink-950/50 hover:shadow-pink-600/30 hover:scale-[1.03] active:scale-[0.98] transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer min-w-[140px]"
              >
                <span>Hire Me</span>
                <Sparkles className="w-4 h-4 text-pink-300" />
              </button>

              {/* Social Icons matching screenshot 4 (Facebook, YouTube, Instagram, LinkedIn) */}
              <div className="flex items-center gap-3 pt-2 sm:pt-0">
                <a
                  href={personalInfo.socials.facebook}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-fb"
                  className="w-11 h-11 rounded-full bg-[#23103e]/90 hover:bg-pink-600 border border-purple-700/50 hover:border-pink-500 text-purple-200 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.youtube}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-yt"
                  className="w-11 h-11 rounded-full bg-[#23103e]/90 hover:bg-pink-600 border border-purple-700/50 hover:border-pink-500 text-purple-200 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.instagram}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-ig"
                  className="w-11 h-11 rounded-full bg-[#23103e]/90 hover:bg-pink-600 border border-purple-700/50 hover:border-pink-500 text-purple-200 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </a>

                <a
                  href={personalInfo.socials.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  id="hero-social-li"
                  className="w-11 h-11 rounded-full bg-[#23103e]/90 hover:bg-pink-600 border border-purple-700/50 hover:border-pink-500 text-purple-200 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-110 shadow-md shadow-black/40"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-5 h-5" />
                </a>
              </div>
            </div>

            {/* Micro Highlights Pill */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-6 text-xs sm:text-sm text-purple-300/80 pt-2 border-t border-purple-900/40">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-pink-400" />
                20+ AI Websites Built
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-pink-400" />
                WordPress Development
              </span>
            </div>
          </div>

          {/* Right Column: Hero Portrait Photo */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end relative">
            <div className="relative w-full max-w-sm sm:max-w-md">
              
              {/* Backing Ambient Frame */}
              <div className="absolute -inset-2 bg-gradient-to-tr from-pink-600/30 via-purple-600/30 to-indigo-600/30 rounded-3xl blur-xl" />
              
              {/* Portrait Container */}
              <div className="relative rounded-2xl overflow-hidden border border-purple-600/30 bg-[#1c0a36] shadow-2xl shadow-purple-950/70 aspect-[3/4]">
                <img
                  src={portfolioImages.hero}
                  alt="Khushi - Digital Marketer"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-top hover:scale-105 transition-transform duration-700 ease-out"
                />

                {/* Subtle bottom vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#16082b] via-transparent to-transparent opacity-60 pointer-events-none" />

                {/* Floating Tag Bottom Badge */}
                <div className="absolute bottom-4 left-4 right-4 p-3.5 rounded-xl bg-[#120524]/90 border border-purple-500/30 backdrop-blur-md flex items-center justify-between shadow-lg">
                  <div>
                    <p className="text-xs font-semibold text-pink-400 uppercase tracking-wider">
                      Available for Projects
                    </p>
                    <p className="text-sm font-bold text-white">
                      Digital Growth Specialist
                    </p>
                  </div>
                  <button
                    onClick={onOpenContact}
                    className="w-8 h-8 rounded-full bg-pink-600/80 hover:bg-pink-500 text-white flex items-center justify-center transition-colors"
                    aria-label="Connect"
                  >
                    <ArrowUpRight className="w-4 h-4" />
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
