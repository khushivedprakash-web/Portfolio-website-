import React, { useState, useEffect } from 'react';
import { ToolItem, toolsData } from '../data/toolsAndCertificatesData';
import { X } from 'lucide-react';

export const ToolsSection: React.FC = () => {
  const [activeTool, setActiveTool] = useState<ToolItem | null>(null);

  useEffect(() => {
    if (!activeTool) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveTool(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeTool]);

  return (
    <section
      id="tools"
      className="relative py-16 sm:py-20 bg-[#050B0D] text-white overflow-x-hidden border-t border-[#063C38]"
    >
      {/* Subtle emerald grid & ambient radial glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#063C38_1px,transparent_1px)] [background-size:24px_24px] opacity-35 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[280px] bg-[#063C38]/30 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header: "Tools I Use" */}
        <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
          <h2
            id="tools-heading"
            className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase"
          >
            Tools I <span className="text-[#D7FF4F]">Use</span>
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#A6ADAD]">
            Industry-standard analytical, SEO, and creative software powering data-backed growth.
          </p>
        </div>

        {/* 12 Circular Image Badges — 2 explicit horizontal rows of 6 tools */}
        <div
          id="tools-emblems-grid"
          className="space-y-6 sm:space-y-8 overflow-x-auto pb-2 [scrollbar-width:none] [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {[toolsData.slice(0, 6), toolsData.slice(6, 12)].map((rowTools, rowIdx) => (
            <div
              key={rowIdx}
              id={`tools-row-${rowIdx + 1}`}
              className="grid grid-cols-6 gap-x-3 sm:gap-x-5 lg:gap-x-6 min-w-[600px] sm:min-w-0 justify-items-center items-start pt-2"
            >
              {rowTools.map((tool) => (
                <div
                  key={tool.id}
                  id={`tool-badge-${tool.id}`}
                  onClick={() => setActiveTool(activeTool?.id === tool.id ? null : tool)}
                  className="group w-full max-w-[144px] flex flex-col items-center cursor-pointer transition-all duration-300 transform hover:-translate-y-1.5"
                >
                  {/* Glassmorphic Circular Emblem with Subtle Curved Emerald Ring & Lime Hover */}
                  <div
                    className="relative w-[72px] h-[72px] sm:w-[86px] sm:h-[86px] lg:w-[96px] lg:h-[96px] rounded-full p-[2.5px] bg-gradient-to-tr from-[#063C38]/90 via-[#092B2B]/70 to-[#D7FF4F]/45 backdrop-blur-md group-hover:from-[#D7FF4F] group-hover:to-[#063C38] shadow-lg shadow-black/60 group-hover:scale-105 transition-all duration-300 flex items-center justify-center"
                  >
                    {/* Secondary subtle curved inner ring */}
                    <div className="w-full h-full rounded-full p-[2.5px] bg-[#050B0D]/90 ring-1 ring-white/5 flex items-center justify-center">
                      {/* Inner Tool Canvas */}
                      <div
                        className={`w-full h-full rounded-full ${tool.bgGradient} flex items-center justify-center overflow-hidden shadow-inner p-2 sm:p-2.5`}
                      >
                        <img
                          src={tool.imageUrl}
                          alt={tool.name}
                          className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-300"
                          loading="lazy"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Compact Balanced Tool Name Under Emblem */}
                  <span className="mt-2.5 text-[11px] sm:text-xs font-semibold text-[#A6ADAD] text-center group-hover:text-[#D7FF4F] transition-colors w-full max-w-[132px] leading-snug break-words">
                    {tool.name}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>

        {/* Interactive Tool Detail Screen Modal */}
        {activeTool && (
          <div
            id="active-tool-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setActiveTool(null)}
          >
            <div
              id="active-tool-screen"
              className="relative w-full max-w-lg rounded-3xl bg-[#092B2B] border border-[#063C38] p-6 sm:p-8 shadow-2xl shadow-black/70 text-left overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                id="close-active-tool-modal-btn"
                onClick={() => setActiveTool(null)}
                className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer group"
                aria-label="Close tool screen"
                title="Close (Esc)"
              >
                <X className="w-5 h-5 transition-colors" />
              </button>

              <div className="flex items-center gap-4 mb-6 pr-14">
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2.5 bg-[#050B0D] border border-[#063C38] shrink-0 flex items-center justify-center shadow-lg">
                  <img
                    src={activeTool.imageUrl}
                    alt={activeTool.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-[#D7FF4F] uppercase tracking-widest block mb-1">
                    {activeTool.category}
                  </span>
                  <h3 className="text-2xl font-black text-white leading-tight">
                    {activeTool.name}
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl bg-[#050B0D]/80 border border-[#063C38] p-4 sm:p-5 mb-6">
                <p className="text-xs sm:text-sm font-semibold text-[#D7FF4F] uppercase tracking-wider mb-1.5">
                  How Khushi Uses This Tool:
                </p>
                <p className="text-sm sm:text-base text-[#A6ADAD] leading-relaxed">
                  {activeTool.description}
                </p>
              </div>

              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="btn-close-active-tool-bottom"
                  onClick={() => setActiveTool(null)}
                  className="w-full py-3 rounded-xl font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm shadow-lg"
                >
                  <X className="w-4 h-4 text-[#D7FF4F]" />
                  <span>Close Screen</span>
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
