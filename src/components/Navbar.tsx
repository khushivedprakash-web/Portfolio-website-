import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowRight, Sparkles, Download } from 'lucide-react';
import { personalInfo, portfolioImages } from '../data/portfolioData';
import { downloadPdfCv } from '../utils/generatePdfCv';

interface NavbarProps {
  onOpenContact: (presetService?: string) => void;
  onOpenResume?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact, onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [mobileMenuOpen]);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Tools', href: '#tools' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Certificates', href: '#certificates' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#0f061d]/90 backdrop-blur-md border-b border-purple-900/30 py-3 shadow-xl shadow-black/40'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          {/* Brand Logo */}
          <a
            href="#home"
            id="nav-logo-link"
            className="flex items-center gap-2 group"
          >
            <span className="text-xl sm:text-2xl font-bold tracking-tight text-white flex items-center">
              Khushi<span className="text-pink-500 text-2xl leading-none">.</span>
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                id={`nav-link-${link.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="text-sm font-medium text-purple-200/90 hover:text-white transition-colors relative py-1 hover:after:w-full after:w-0 after:h-[2px] after:bg-gradient-to-r after:from-pink-500 after:to-purple-500 after:absolute after:bottom-0 after:left-0 after:transition-all after:duration-300"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Buttons */}
          <div className="hidden md:flex items-center gap-3">
            {/* Direct PDF Download CV Button */}
            <button
              id="nav-download-cv-btn"
              onClick={() => downloadPdfCv()}
              className="px-4 py-2 rounded-full text-xs font-semibold text-purple-200 hover:text-white bg-purple-950/70 hover:bg-purple-900 border border-purple-700/50 hover:border-pink-500/50 shadow-sm transition-all flex items-center gap-1.5 cursor-pointer active:scale-95"
              title="Download Khushi's CV as PDF"
            >
              <Download className="w-3.5 h-3.5 text-pink-400" />
              <span>Download CV (PDF)</span>
            </button>

            <button
              id="nav-hire-me-btn"
              onClick={() => onOpenContact()}
              className="relative group px-6 py-2.5 rounded-full text-sm font-semibold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 shadow-lg shadow-pink-900/40 hover:shadow-pink-600/50 hover:scale-[1.02] active:scale-[0.98] transition-all duration-200 flex items-center gap-2 cursor-pointer"
            >
              <span>Hire Me</span>
              <Sparkles className="w-4 h-4 group-hover:rotate-12 transition-transform" />
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <div className="flex md:hidden items-center gap-2">
            <button
              id="mobile-menu-toggle-btn"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-purple-200 hover:text-white bg-purple-950/50 border border-purple-800/40"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {mobileMenuOpen && (
          <div
            id="mobile-navigation-drawer"
            className="md:hidden mt-3 p-5 rounded-2xl bg-[#14082c]/95 border border-purple-800/40 shadow-2xl backdrop-blur-xl animate-in fade-in slide-in-from-top-2 duration-200"
          >
            <div className="flex items-center justify-between pb-3 mb-2 border-b border-purple-800/40">
              <span className="text-xs font-bold uppercase tracking-wider text-purple-300">Navigation Menu</span>
              <button
                id="close-mobile-drawer-btn"
                onClick={() => setMobileMenuOpen(false)}
                className="w-8 h-8 rounded-full flex items-center justify-center text-purple-200 hover:text-white bg-purple-900/80 hover:bg-pink-600 border border-purple-600/50 shadow-md transition-all cursor-pointer"
                aria-label="Close menu"
                title="Close (Esc)"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-2 rounded-lg text-base font-medium text-purple-100 hover:bg-purple-900/40 hover:text-pink-300 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="pt-2 border-t border-purple-900/40 mt-1 flex flex-col gap-2">
                {/* Direct PDF Download CV Button in Mobile Drawer */}
                <button
                  id="mobile-nav-download-cv-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    downloadPdfCv();
                  }}
                  className="w-full py-3 rounded-full text-center text-sm font-bold text-white bg-gradient-to-r from-pink-600 to-purple-600 shadow-lg shadow-pink-950/50 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <Download className="w-4 h-4" />
                  <span>Direct PDF Download CV</span>
                </button>

                <button
                  id="mobile-nav-hire-btn"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenContact();
                  }}
                  className="w-full py-3 rounded-full text-center text-sm font-semibold text-white bg-purple-900/80 hover:bg-purple-800 border border-purple-700/60 shadow-lg shadow-pink-900/20 flex items-center justify-center gap-2 cursor-pointer active:scale-95"
                >
                  <span>Hire Me</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  id="btn-close-mobile-nav-bottom"
                  onClick={() => setMobileMenuOpen(false)}
                  className="w-full py-2.5 rounded-full text-xs font-semibold text-purple-200 hover:text-white bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                >
                  <X className="w-4 h-4 text-pink-400" />
                  <span>Close Menu</span>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};
