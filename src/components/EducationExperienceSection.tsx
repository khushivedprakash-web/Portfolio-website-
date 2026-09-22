import React, { useState, useEffect } from 'react';
import { GraduationCap, Briefcase, Calendar, MapPin, Building2, X, CheckCircle2 } from 'lucide-react';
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
      className="relative py-24 bg-[#16082c] text-white overflow-hidden border-t border-purple-900/30"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 -right-20 w-96 h-96 bg-purple-700/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-pink-600/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span
            id="timeline-sublabel"
            className="text-sm font-extrabold tracking-widest text-purple-300 uppercase inline-block mb-3"
          >
            QUALIFICATIONS & BACKGROUND
          </span>
          <h2
            id="timeline-heading"
            className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight"
          >
            Education & Experience
          </h2>
          <p className="mt-4 text-base sm:text-lg text-purple-200/80">
            A proven trajectory combining academic rigor in communications with hands-on digital leadership.
          </p>
        </div>

        {/* Two Columns Grid matching Screenshot 3 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          
          {/* LEFT COLUMN: MY EDUCATION */}
          <div
            id="education-column"
            className="relative rounded-3xl bg-[#0d041c]/90 border-2 border-purple-600/40 p-6 sm:p-8 shadow-2xl shadow-purple-950/60"
          >
            {/* Column Title with Node Anchor */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-purple-800/40">
              <div className="w-9 h-9 rounded-lg bg-purple-900/60 border border-purple-500/50 flex items-center justify-center text-purple-300 shadow-md">
                <GraduationCap className="w-5 h-5" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase font-sans">
                MY EDUCATION
              </h3>
            </div>

            {/* Futuristic Connected Timeline structure from Screenshot 3 */}
            <div className="relative pl-6 sm:pl-8 space-y-6 sm:space-y-8 before:absolute before:left-2 sm:before:left-3 before:top-4 before:bottom-4 before:w-[2px] before:bg-purple-600/60">
              {educationData.map((edu, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedItem({ type: 'education', item: edu })}
                  className="relative group rounded-2xl bg-[#14062a] border border-purple-700/50 hover:border-pink-500/60 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-purple-950/50 cursor-pointer active:scale-[0.99]"
                  title="Click to view details"
                >
                  {/* Square Node Marker on Timeline rail matching screenshot 3 icon */}
                  <div className="absolute -left-[31px] sm:-left-[39px] top-6 w-5 h-5 rounded-[4px] bg-[#1a0836] border-2 border-purple-400 group-hover:border-pink-400 flex items-center justify-center transition-colors shadow-sm shadow-black">
                    <div className="w-1.5 h-1.5 rounded-xs bg-pink-400" />
                  </div>

                  {/* Year Tag */}
                  <span className="text-sm font-bold text-indigo-400 group-hover:text-pink-400 transition-colors tracking-wide block mb-1">
                    {edu.period}
                  </span>

                  {/* Degree / Level */}
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-1.5 leading-snug">
                    {edu.degree}
                  </h4>

                  {/* Institution */}
                  <p className="text-sm sm:text-base text-purple-200/90 font-medium">
                    {edu.institution}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT COLUMN: MY EXPERIENCE */}
          <div
            id="experience-column"
            className="relative rounded-3xl bg-[#0d041c]/90 border-2 border-purple-600/40 p-6 sm:p-8 shadow-2xl shadow-purple-950/60"
          >
            {/* Column Title with Node Anchor */}
            <div className="flex items-center gap-3 mb-8 pb-4 border-b border-purple-800/40">
              <div className="w-9 h-9 rounded-lg bg-pink-900/60 border border-pink-500/50 flex items-center justify-center text-pink-300 shadow-md">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-2xl sm:text-3xl font-extrabold tracking-wide text-white uppercase font-sans">
                MY EXPERIENCE
              </h3>
            </div>

            {/* Experience Cards matching Screenshot 3 */}
            <div className="space-y-6 sm:space-y-8">
              {experienceData.map((exp, idx) => (
                <div
                  key={idx}
                  onClick={() => setSelectedItem({ type: 'experience', item: exp })}
                  className="group rounded-2xl bg-[#14062a] border border-purple-700/50 hover:border-pink-500/60 p-5 sm:p-6 transition-all duration-300 hover:shadow-xl hover:shadow-purple-950/50 relative overflow-hidden cursor-pointer active:scale-[0.99]"
                  title="Click to view details"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-pink-500/5 rounded-full blur-xl group-hover:bg-pink-500/10 pointer-events-none transition-all" />

                  {/* Period badge */}
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-sm font-bold text-indigo-400 group-hover:text-pink-400 transition-colors tracking-wide">
                      {exp.period}
                    </span>
                    <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-purple-900/50 border border-purple-700/50 text-purple-200">
                      Professional
                    </span>
                  </div>

                  {/* Role Title */}
                  <h4 className="text-lg sm:text-xl font-bold text-white mb-1 leading-snug">
                    {exp.role}
                  </h4>

                  {/* Company / Organization */}
                  <p className="text-sm sm:text-base text-purple-200/90 font-medium mb-3">
                    {exp.company}
                  </p>

                  {/* Highlights / Responsibilities */}
                  {exp.description && (
                    <p className="text-xs sm:text-sm text-neutral-300 leading-relaxed">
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedItem(null)}
        >
          <div
            id="timeline-detail-modal-screen"
            className="relative w-full max-w-xl rounded-3xl bg-[#14062a] border-2 border-purple-600/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 text-left overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prominent Cross Button to leave current screen */}
            <button
              id="close-timeline-modal-btn"
              onClick={() => setSelectedItem(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
              aria-label="Close detail screen"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
            </button>

            {/* Header */}
            <div className="flex items-center gap-3.5 mb-6 pr-14">
              <div className="w-12 h-12 rounded-2xl bg-purple-900/70 border border-purple-500/50 flex items-center justify-center text-pink-400 shrink-0 shadow-lg">
                {selectedItem.type === 'education' ? (
                  <GraduationCap className="w-6 h-6" />
                ) : (
                  <Briefcase className="w-6 h-6" />
                )}
              </div>
              <div>
                <span className="text-xs font-bold text-pink-400 uppercase tracking-widest block mb-0.5">
                  {selectedItem.type === 'education' ? 'Academic Background' : 'Career Milestone'}
                </span>
                <h3 className="text-xl sm:text-2xl font-black text-white leading-tight">
                  {selectedItem.type === 'education' ? selectedItem.item.degree : selectedItem.item.role}
                </h3>
              </div>
            </div>

            {/* Content Details */}
            <div className="rounded-2xl bg-[#1d083a] border border-purple-800/60 p-5 mb-6 space-y-3">
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold pb-2 border-b border-purple-800/40">
                <span className="text-purple-300">
                  {selectedItem.type === 'education' ? 'Institution' : 'Organization'}
                </span>
                <span className="text-white">
                  {selectedItem.type === 'education' ? selectedItem.item.institution : selectedItem.item.company}
                </span>
              </div>
              <div className="flex items-center justify-between text-xs sm:text-sm font-semibold pb-2 border-b border-purple-800/40">
                <span className="text-purple-300">Timeline</span>
                <span className="text-pink-300">{selectedItem.item.period}</span>
              </div>
              <div className="pt-1">
                <p className="text-xs font-semibold text-purple-200 uppercase tracking-wider mb-2">
                  Key Scope & Impact
                </p>
                <p className="text-sm text-neutral-200 leading-relaxed">
                  {selectedItem.type === 'education'
                    ? `Rigorous academic training emphasizing strategic communications, digital media theory, journalistic inquiry, and high-impact written expression.`
                    : selectedItem.item.description || 'Led dynamic growth initiatives, cross-channel digital marketing campaigns, and client conversion optimization.'}
                </p>
              </div>
            </div>

            {/* Action buttons with Bottom Close Screen cross button */}
            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                id="btn-close-timeline-modal-bottom"
                onClick={() => setSelectedItem(null)}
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
