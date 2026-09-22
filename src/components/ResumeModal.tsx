import React, { useEffect } from 'react';
import { X, Download, Printer, GraduationCap, Briefcase, Award, CheckCircle, Mail, MapPin } from 'lucide-react';
import { personalInfo, educationData, experienceData, statsData } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handlePrint = () => {
    window.print();
  };

  return (
    <div
      id="resume-modal-backdrop"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        id="resume-modal-container"
        className="relative w-full max-w-3xl max-h-[90vh] rounded-3xl bg-[#110524] border border-purple-700/50 shadow-2xl shadow-purple-950 flex flex-col text-left overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Top Bar */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-purple-800/40 bg-[#16082e]">
          <div className="flex items-center gap-2">
            <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">
              Khushi Ved Prakash — Curriculum Vitae
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={handlePrint}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-purple-900/60 hover:bg-purple-800 text-purple-200 hover:text-white border border-purple-700/50 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Print / Save PDF</span>
            </button>
            {/* Prominent Cross Button to leave current screen */}
            <button
              id="close-resume-modal-btn"
              onClick={onClose}
              className="w-10 h-10 rounded-full flex items-center justify-center bg-black/80 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-lg transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
              aria-label="Close CV screen"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
            </button>
          </div>
        </div>

        {/* Scrollable CV Document Body */}
        <div className="overflow-y-auto p-6 sm:p-10 space-y-8 bg-[#0c031a] text-white">
          
          {/* Header */}
          <div className="border-b border-purple-800/40 pb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-white">
                  {personalInfo.fullName}
                </h1>
                <p className="text-base text-pink-400 font-semibold tracking-wide mt-0.5">
                  Digital Marketer & Website Specialist
                </p>
              </div>

              <div className="text-xs text-purple-200/80 space-y-1 sm:text-right">
                <p className="flex sm:justify-end items-center gap-1.5">
                  <Mail className="w-3.5 h-3.5 text-pink-400" />
                  <span>{personalInfo.email}</span>
                </p>
                <p className="flex sm:justify-end items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5 text-purple-400" />
                  <span>{personalInfo.location}</span>
                </p>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-neutral-300 leading-relaxed">
              Results-driven Digital Marketer and Web Designer with a track record of delivering 20+ AI websites, 10+ WordPress installations, and in-depth SEO audits. Skilled at combining creative content creation, data-backed Google Ads campaigns, and strategic brand positioning to scale business visibility and engagement.
            </p>
          </div>

          {/* Key Achievements Grid */}
          <div>
            <h2 className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-3 flex items-center gap-1.5">
              <Award className="w-4 h-4 text-pink-400" />
              Verified Key Metrics
            </h2>
            <div className="grid grid-cols-3 gap-3">
              {statsData.map((s, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-purple-950/40 border border-purple-800/40 text-center">
                  <span className="text-xl sm:text-2xl font-black text-pink-400 block">{s.value}</span>
                  <span className="text-[11px] text-purple-200 capitalize">{s.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Experience */}
          <div>
            <h2 className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <Briefcase className="w-4 h-4 text-pink-400" />
              Professional Experience
            </h2>
            <div className="space-y-5">
              {experienceData.map((exp, idx) => (
                <div key={idx} className="border-l-2 border-purple-700 pl-4 py-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h3 className="text-base font-bold text-white">{exp.role}</h3>
                    <span className="text-xs font-semibold text-indigo-300">{exp.period}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-purple-300 font-medium mb-1.5">{exp.company}</p>
                  {exp.description && (
                    <p className="text-xs text-neutral-300 leading-relaxed mb-2">{exp.description}</p>
                  )}
                  {exp.highlights && (
                    <ul className="space-y-1">
                      {exp.highlights.map((h, hI) => (
                        <li key={hI} className="text-xs text-purple-200/90 flex items-start gap-1.5">
                          <CheckCircle className="w-3 h-3 text-pink-400 shrink-0 mt-0.5" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Education */}
          <div>
            <h2 className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-4 flex items-center gap-1.5">
              <GraduationCap className="w-4 h-4 text-pink-400" />
              Academic Background
            </h2>
            <div className="space-y-4">
              {educationData.map((edu, idx) => (
                <div key={idx} className="border-l-2 border-pink-700 pl-4 py-0.5">
                  <div className="flex flex-wrap items-center justify-between gap-1">
                    <h3 className="text-base font-bold text-white">{edu.degree}</h3>
                    <span className="text-xs font-semibold text-indigo-300">{edu.period}</span>
                  </div>
                  <p className="text-xs sm:text-sm text-purple-300 font-medium">{edu.institution}</p>
                  {edu.gradeOrFocus && (
                    <p className="text-xs text-neutral-400 mt-1">{edu.gradeOrFocus}</p>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Core Competencies */}
          <div>
            <h2 className="text-xs font-bold text-purple-300 uppercase tracking-widest mb-3">
              Core Competencies & Tools
            </h2>
            <div className="flex flex-wrap gap-2">
              {[
                'WordPress & WooCommerce',
                'AI Website Generation',
                'Technical & On-Page SEO',
                'Google Ads & SEM',
                'Social Media Growth Strategies',
                'Content Creation & Copywriting',
                'Google Analytics (GA4)',
                'Brand Communication',
                'English Honours & Analytical Writing'
              ].map((skill, sIdx) => (
                <span
                  key={sIdx}
                  className="px-3 py-1 rounded-md text-xs font-medium bg-purple-950/80 text-purple-200 border border-purple-800/40"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Bottom action */}
        <div className="p-4 border-t border-purple-800/40 bg-[#16082e] flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs text-purple-300">
            Click Print to download as a clean formatted PDF document.
          </p>
          <div className="flex items-center gap-2.5 w-full sm:w-auto justify-end">
            <button
              type="button"
              id="btn-close-resume-modal-bottom"
              onClick={onClose}
              className="w-full sm:w-auto px-4 py-2 rounded-xl text-xs font-semibold text-purple-200 hover:text-white bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <X className="w-4 h-4 text-pink-400" />
              <span>Close Screen</span>
            </button>
            <button
              onClick={handlePrint}
              className="w-full sm:w-auto px-5 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 shadow-md shadow-pink-950 flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download / Print CV</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
