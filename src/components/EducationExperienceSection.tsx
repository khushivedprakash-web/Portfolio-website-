import React, { useState, useEffect } from 'react';
import { GraduationCap, Briefcase, X } from 'lucide-react';
import { educationData, experienceData } from '../data/portfolioData';

type SelectedItem = 
  | { type: 'education'; item: typeof educationData[0] }
  | { type: 'experience'; item: typeof experienceData[0] };

export const EducationExperienceSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = useState<SelectedItem | null>(null);

  useEffect(() => {
    if (!selectedItem) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedItem(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedItem]);

  return (
    <section
      id="timeline"
      className="relative py-24 bg-gradient-to-b from-[#092B2B]/65 via-[#062021] to-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-[#063C38]/40 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#092B2B]/50 rounded-full blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="timeline-sublabel"
            className="text-sm font-extrabold tracking-widest text-[#D7FF4F] uppercase inline-block mb-3"
          >
            QUALIFICATIONS &amp; BACKGROUND
          </span>
          <h2
            id="timeline-heading"
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Education &amp; Experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-[#A6ADAD]">
            A proven trajectory combining academic rigor in communications with hands-on digital leadership.
          </p>
        </div>

        {/* Two Columns Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: MY EDUCATION */}
          <div
            id="education-column"
            className="relative rounded-3xl bg-[#050B0D]/85 border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/50"
          >
            {/* Column Title with Node Anchor */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#063C38]">
              <div className="w-9 h-9 rounded-lg bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase font-sans">
                MY EDUCATION
              </h3>
            </div>

            {/* Connected Timeline structure */}
            <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-4 before:bottom-4 before:w-[2px] before:bg-[#063C38]">
              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedItem({ type: 'education', item: edu })}
                  className="relative group rounded-2xl bg-[#092B2B]/55 border border-[#063C38] hover:border-[#D7FF4F]/60 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 cursor-pointer active:scale-[0.99]"
                  title="Click to view details"
                >
                  {/* Square Node Marker on Timeline rail */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-5 h-5 rounded-[4px] bg-[#050B0D] border-2 border-[#063C38] group-hover:border-[#D7FF4F] flex items-center justify-center transition-colors shadow-sm shadow-black">
                    <div className="w-1.5 h-1.5 rounded-xs bg-[#D7FF4F]" />
                  </div>

                  {/* Year Tag */}
                  <span className="text-sm font-bold text-[#D7FF4F] tracking-wide block mb-1 tabular-nums">
                    {edu.period}
                  </span>

                  {/* Degree / Level */}
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5 leading-snug">
                    {edu.degree}
                  </h4>

                  {/* Institution */}
                  <p className="text-sm sm:text-base text-[#A6ADAD] font-medium">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: MY EXPERIENCE */}
          <div
            id="experience-column"
            className="relative rounded-3xl bg-[#050B0D]/85 border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/50"
          >
            {/* Column Title with Node Anchor */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-[#063C38]">
              <div className="w-9 h-9 rounded-lg bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shadow-md">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase font-sans">
                MY EXPERIENCE
              </h3>
            </div>

            {/* Experience Cards */}
            <div className="space-y-6 sm:space-y-8">
              {experienceData.map((exp, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedItem({ type: 'experience', item: exp })}
                  className="group rounded-2xl bg-[#092B2B]/55 border border-[#063C38] hover:border-[#D7FF4F]/60 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-black/50 relative overflow-hidden cursor-pointer active:scale-[0.99]"
                  title="Click to view details"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-[#063C38]/30 rounded-full blur-xl group-hover:bg-[#D7FF4F]/10 pointer-events-none transition-all" />

                  {/* Period */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-bold text-[#D7FF4F] tracking-wide tabular-nums">
                      {exp.period}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#063C38] border border-[#D7FF4F]/25 text-white">
                      Professional
                    </span>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-1 leading-snug">
                    {exp.role}
                  </h4>

                  {/* Company / Organization */}
                  <p className="text-sm sm:text-base text-white/85 font-medium mb-3">
                    {exp.company}
                  </p>

                  {/* Highlights / Responsibilities */}
                  {exp.description && (
                    <p className="text-xs sm:text-sm text-[#A6ADAD] leading-relaxed">
                      {exp.description}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>

        </div>

      </div>

      {/* Interactive Detail Modal Screen for Education and Experience */}
      {selectedItem && (
        <div
          id="timeline-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            id="timeline-detail-modal-screen"
            className="relative w-full max-w-xl rounded-3xl bg-[#092B2B] border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/70 text-left overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-timeline-modal-btn"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
              aria-label="Close detail screen"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 transition-colors" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6 pr-14">
              <div className="w-12 h-12 rounded-2xl bg-[#063C38] border border-[#D7FF4F]/30 flex items-center justify-center text-[#D7FF4F] shrink-0 shadow-lg">
                {selectedItem.type === 'education' ? (
                  <GraduationCap className="w-6 h-6" />
                ) : (
                  <Briefcase className="w-6 h-6" />
                )}
              </div>
              <div>
                <span className="text-xs font-bold text-[#D7FF4F] uppercase tracking-widest block mb-0.5">
                  {selectedItem.type === 'education' ? 'Academic Background' : 'Career Milestone'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {selectedItem.type === 'education' ? selectedItem.item.degree : selectedItem.item.role}
                </h3>
              </div>
            </div>

            {/* Content Details */}
            <div className="rounded-2xl bg-[#050B0D]/80 border border-[#063C38] p-5 mb-6 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold pb-2 border-b border-[#063C38]">
                <span className="text-[#A6ADAD]">
                  {selectedItem.type === 'education' ? 'Institution' : 'Organization'}
                </span>
                <span className="text-white">
                  {selectedItem.type === 'education' ? selectedItem.item.institution : selectedItem.item.company}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold pb-2 border-b border-[#063C38]">
                <span className="text-[#A6ADAD]">Timeline</span>
                <span className="text-[#D7FF4F] tabular-nums">{selectedItem.item.period}</span>
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider mb-2">
                  Key Scope &amp; Impact
                </p>
                <p className="text-sm text-[#A6ADAD] leading-relaxed">
                  {selectedItem.type === 'education'
                    ? `Rigorous academic training emphasizing strategic communications, digital media theory, journalistic inquiry, and high-impact written expression.`
                    : selectedItem.item.description || 'Led dynamic growth initiatives, cross-channel digital marketing campaigns, and client conversion optimization.'}
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                id="btn-close-timeline-modal-bottom"
                onClick={() => setSelectedItem(null)}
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
