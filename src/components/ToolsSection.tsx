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
      className="relative py-20 sm:py-24 bg-[#0a0216] text-white overflow-hidden border-t border-purple-900/40"
    >
      {/* Background ambient digital grid & noise glow */}
      <div className="absolute inset-0 bg-[radial-gradient(#a855f7_1px,transparent_1px)] [background-size:24px_24px] opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-purple-600/10 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header: "Tools I Use" */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-16">
          <h2
            id="tools-heading"
            className="text-3xl sm:text-5xl font-black text-white tracking-tight uppercase"
          >
            Tools I Use
          </h2>
          <p className="mt-3 text-sm sm:text-base text-purple-200/80">
            Industry-standard analytical, SEO, and creative software powering data-backed growth.
          </p>
        </div>

        {/* 12 Circular Image Badges Grid (2 rows of 6 on large screens) */}
        <div
          id="tools-emblems-grid"
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-6 sm:gap-8 justify-items-center"
        >
          {toolsData.map((tool) => (
            <div
              key={tool.id}
              id={`tool-badge-${tool.id}`}
              onClick={() => setActiveTool(activeTool?.id === tool.id ? null : tool)}
              className="group flex flex-col items-center cursor-pointer transition-all duration-300 transform hover:-translate-y-2"
            >
              {/* Circular Emblem with Outer Glow Ring */}
              <div
                className={`relative w-28 h-28 sm:w-32 sm:h-32 rounded-full p-[3px] bg-gradient-to-tr ${tool.borderGradient} shadow-xl shadow-purple-950/60 group-hover:shadow-2xl group-hover:scale-105 transition-all duration-300 flex items-center justify-center`}
              >
                {/* Secondary inner ring */}
                <div className="w-full h-full rounded-full p-[3px] bg-[#1a0833] flex items-center justify-center">
                  {/* Inner Tool Canvas with Easily Replaceable Image */}
                  <div
                    className={`w-full h-full rounded-full ${tool.bgGradient} flex items-center justify-center overflow-hidden shadow-inner p-3`}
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

              {/* Tool Name Under Emblem */}
              <span className="mt-3 text-xs sm:text-sm font-bold text-neutral-200 text-center group-hover:text-pink-300 transition-colors max-w-[120px] leading-tight">
                {tool.name}
              </span>
            </div>
          ))}
        </div>

        {/* Interactive Tool Detail Screen Modal when a tool is clicked */}
        {activeTool && (
          <div
            id="active-tool-modal-backdrop"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
            onClick={() => setActiveTool(null)}
          >
            <div
              id="active-tool-screen"
              className="relative w-full max-w-lg rounded-3xl bg-[#14062a] border-2 border-purple-600/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 text-left overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Prominent Cross Button to leave current screen */}
              <button
                id="close-active-tool-modal-btn"
                onClick={() => setActiveTool(null)}
                className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
                aria-label="Close tool screen"
                title="Close (Esc)"
              >
                <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
              </button>

              <div className="flex items-center gap-4 mb-6 pr-14">
                {/* Tool Icon Emblem Preview */}
                <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl p-2.5 bg-purple-950/80 border border-purple-500/40 shrink-0 flex items-center justify-center shadow-lg shadow-purple-950">
                  <img
                    src={activeTool.imageUrl}
                    alt={activeTool.name}
                    className="w-full h-full object-contain"
                  />
                </div>
                <div>
                  <span className="text-xs font-bold text-pink-400 uppercase tracking-widest block mb-1">
                    {activeTool.category}
                  </span>
                  <h3 className="text-2xl font-black text-white leading-tight">
                    {activeTool.name}
                  </h3>
                </div>
              </div>

              <div className="rounded-2xl bg-[#1c0838] border border-purple-800/60 p-4 sm:p-5 mb-6">
                <p className="text-xs sm:text-sm font-semibold text-purple-200 uppercase tracking-wider mb-1.5">
                  How Khushi Uses This Tool:
                </p>
                <p className="text-sm sm:text-base text-neutral-200 leading-relaxed">
                  {activeTool.description}
                </p>
              </div>

              {/* Action buttons with Bottom Close Screen cross button */}
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  id="btn-close-active-tool-bottom"
                  onClick={() => setActiveTool(null)}
                  className="w-full py-3 rounded-xl font-semibold text-white bg-purple-950/90 hover:bg-pink-600 border border-purple-700/60 hover:border-pink-500 transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 text-sm shadow-lg"
                >
                  <X className="w-4 h-4 text-pink-300" />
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
