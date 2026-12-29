import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Sparkles, X, CheckCircle2, ArrowRight, Upload, Image as ImageIcon, FileSpreadsheet, FileText } from 'lucide-react';
import { portfolioProjects } from '../data/portfolioData';
import { ProjectItem, ExcelSheetData } from '../types';
import { ImageCropperModal } from './ImageCropperModal';
import { ExcelSheetViewer } from './ExcelSheetViewer';
import { downloadAuditPdf } from '../utils/generateAuditPdf';

interface ProjectsSectionProps {
  onOpenContact: (presetService?: string) => void;
}

type CategoryType = 'Websites' | 'SEO Audits' | 'Socia Media Pages';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<CategoryType>('Websites');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalViewMode, setModalViewMode] = useState<'image' | 'excel' | 'pdf'>('excel');
  const [cardViewModes, setCardViewModes] = useState<Record<string, 'image' | 'excel'>>({});
  const [notification, setNotification] = useState<string | null>(null);

  const [cropperTarget, setCropperTarget] = useState<{
    projectId: string;
    imageUrl: string;
    title: string;
  } | null>(null);

  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeProjectIdForImageRef = useRef<string | null>(null);

  const [projects, setProjects] = useState<ProjectItem[]>(() => {
    try {
      const saved = localStorage.getItem('khushi_portfolio_projects_v7');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          const hydrated = parsed
            .filter((p: ProjectItem) => p.id !== 'seo-audit-3')
            .map((p: ProjectItem) => {
              const defaultMatch = portfolioProjects.find((dp) => dp.id === p.id);
              if (defaultMatch) {
                return {
                  ...p,
                  title: defaultMatch.title,
                  excelData: defaultMatch.excelData,
                  pdfUrl: defaultMatch.pdfUrl,
                  image: (p.id.startsWith('social-') || ((p.id === 'any2digital-website' || p.id === 'brandnex-dentists-landing' || p.id.startsWith('seo-audit-')) && !p.image?.startsWith('data:')) || !p.image) ? defaultMatch.image : p.image,
                  link: defaultMatch.link || p.link,
                  description: defaultMatch.description,
                  metrics: defaultMatch.metrics,
                  tags: defaultMatch.tags
                };
              }
              return p;
            });
          const existingIds = new Set(hydrated.map((p: ProjectItem) => p.id));
          const newlyAddedDefaults = portfolioProjects.filter((dp) => !existingIds.has(dp.id));
          return [...hydrated, ...newlyAddedDefaults];
        }
      }
    } catch (e) {
      console.error('Failed to load portfolio projects from storage', e);
    }
    return portfolioProjects;
  });

  const saveProjects = (updated: ProjectItem[]) => {
    setProjects(updated);
    try {
      localStorage.setItem('khushi_portfolio_projects_v7', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save portfolio to storage', e);
    }
  };

  const handleUpdateProjectExcelData = (projectId: string, newExcelData: ExcelSheetData) => {
    const updated = projects.map((p) => {
      if (p.id === projectId) {
        return { ...p, excelData: newExcelData };
      }
      return p;
    });
    saveProjects(updated);
    if (selectedProject && selectedProject.id === projectId) {
      setSelectedProject((prev) => (prev ? { ...prev, excelData: newExcelData } : null));
    }
    setNotification('Excel audit data sheet updated successfully!');
  };

  useEffect(() => {
    if (!selectedProject) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedProject(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  const tabs: { id: CategoryType; label: string }[] = [
    { id: 'Websites', label: 'Websites' },
    { id: 'SEO Audits', label: 'SEO Audits' },
    { id: 'Socia Media Pages', label: 'Socia Media Pages' },
  ];

  const tabProjects = projects.filter((p) => p.category === activeTab);

  const handleTabChange = (tab: CategoryType) => {
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, tabProjects.length - 1) : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= tabProjects.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (currentIndex >= tabProjects.length) {
      setCurrentIndex(0);
    }
  }, [tabProjects.length, currentIndex]);

  const triggerImageUploadFor = (projectId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    activeProjectIdForImageRef.current = projectId;
    fileInputRef.current?.click();
  };

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    const projectId = activeProjectIdForImageRef.current;
    if (!file || !projectId) return;

    if (!file.type.startsWith('image/')) {
      alert('Please upload a valid image file (PNG, JPG, WebP, etc.).');
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const base64 = uploadEvent.target?.result as string;
      if (base64) {
        const proj = projects.find((p) => p.id === projectId);
        setCropperTarget({
          projectId,
          imageUrl: base64,
          title: proj ? proj.title : 'Project Screenshot',
        });
      }
    };
    reader.readAsDataURL(file);

    e.target.value = '';
  };

  const handleApplyCrop = (croppedDataUrl: string) => {
    if (!cropperTarget) return;
    const { projectId } = cropperTarget;
    const updated = projects.map((p) => (p.id === projectId ? { ...p, image: croppedDataUrl } : p));
    saveProjects(updated);
    setSelectedProject((prev) => (prev && prev.id === projectId ? { ...prev, image: croppedDataUrl } : prev));
    setNotification('Cropped image applied successfully!');
    setCropperTarget(null);
  };

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-28 bg-gradient-to-b from-[#071D1E] via-[#092B2B]/65 to-[#050B0D] text-white overflow-hidden border-t border-[#063C38]"
    >
      {/* Background ambient emerald lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[720px] h-[360px] bg-[#063C38]/40 blur-[150px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-[#092B2B]/50 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p
            id="portfolio-sublabel"
            className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-[#D7FF4F] uppercase mb-3 inline-block"
          >
            PORTFOLIO
          </p>
          <h2
            id="portfolio-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-tight"
          >
            MY RECENT <span className="text-[#D7FF4F]">WORK</span>
          </h2>

          {/* Filter Pills */}
          <div
            id="portfolio-filter-tabs"
            className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 mt-8"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id.toLowerCase().replace(/\s+/g, '-')}`}
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-6 sm:px-8 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer border-2 ${
                    isActive
                      ? 'bg-[#D7FF4F] text-[#050B0D] border-[#D7FF4F] shadow-xl shadow-black/40 scale-105'
                      : 'bg-[#050B0D]/80 text-white border-white/35 hover:border-[#D7FF4F] hover:text-[#D7FF4F]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="#certificates"
              id="tab-certificates-link"
              className="px-6 sm:px-8 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer border-2 bg-[#092B2B]/80 text-white border-[#063C38] hover:bg-[#063C38] hover:text-[#D7FF4F] hover:border-[#D7FF4F] flex items-center gap-1.5"
            >
              <span>Certificates</span>
            </a>
          </div>

          {/* Toast Notification */}
          {notification && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#063C38] border border-[#D7FF4F]/40 text-white text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#D7FF4F] shrink-0" />
              <span>{notification}</span>
              <button
                onClick={() => setNotification(null)}
                className="ml-1 p-0.5 rounded-full hover:bg-[#092B2B] text-[#D7FF4F] hover:text-white transition-colors cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Carousel Container */}
        <div className="relative mt-8 sm:mt-12 group">
          
          {/* Previous Arrow Button */}
          <button
            id="portfolio-carousel-prev-btn"
            onClick={prevSlide}
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#050B0D]/90 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border-2 border-white/60 hover:border-[#D7FF4F] flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="Previous work item"
            title="Previous Project"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Next Arrow Button */}
          <button
            id="portfolio-carousel-next-btn"
            onClick={nextSlide}
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-[#050B0D]/90 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border-2 border-white/60 hover:border-[#D7FF4F] flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="Next work item"
            title="Next Project"
          >
            <ChevronRight className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Carousel Viewport */}
          <div className="overflow-hidden px-1 py-4">
            <div
              ref={carouselTrackRef}
              id="portfolio-carousel-track"
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 items-stretch transition-transform duration-500 ease-out"
            >
              {tabProjects.map((project) => (
                <div
                  key={project.id}
                  id={`carousel-item-${project.id}`}
                  onClick={() => {
                    setModalViewMode(project.pdfUrl ? 'pdf' : project.excelData ? 'excel' : 'image');
                    setSelectedProject(project);
                  }}
                  className="group relative flex flex-col bg-[#050B0D] rounded-xl overflow-hidden border border-[#063C38] hover:border-[#D7FF4F]/70 shadow-2xl shadow-black/70 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                >
                  {/* Image Preview Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#050B0D] border-b border-[#063C38] flex items-center justify-center">
                    {project.excelData && cardViewModes[project.id] === 'excel' ? (
                      <ExcelSheetViewer data={project.excelData} compact />
                    ) : (
                      <img
                        id={`project-img-${project.id}`}
                        src={project.image}
                        alt={project.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain object-center group-hover:scale-[1.02] transition-transform duration-500"
                      />
                    )}

                    {/* Excel View / Image Toggle if excelData exists */}
                    {project.excelData && (
                      <div
                        className="absolute top-2 right-2 z-20 flex items-center bg-[#050B0D]/90 rounded-md border border-[#063C38] p-0.5 shadow-lg backdrop-blur-sm"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setCardViewModes((prev) => ({ ...prev, [project.id]: 'image' }))}
                          className={`px-2 py-0.5 text-[10px] font-bold rounded transition-colors ${
                            cardViewModes[project.id] !== 'excel'
                              ? 'bg-[#092B2B] text-white shadow'
                              : 'text-[#A6ADAD] hover:text-white'
                          }`}
                          title="View Screenshot Preview"
                        >
                          Image
                        </button>
                        <button
                          type="button"
                          onClick={() => setCardViewModes((prev) => ({ ...prev, [project.id]: 'excel' }))}
                          className={`px-2 py-0.5 text-[10px] font-bold rounded flex items-center gap-1 transition-colors ${
                            cardViewModes[project.id] === 'excel'
                              ? 'bg-[#D7FF4F] text-[#050B0D] shadow'
                              : 'text-[#D7FF4F] hover:text-white'
                          }`}
                          title="View Excel Spreadsheet Data"
                        >
                          <FileSpreadsheet className="w-3 h-3" />
                          <span>Excel</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Box */}
                  <div className="p-5 sm:p-6 bg-[#061315] flex flex-col flex-grow justify-between text-left">
                    <div>
                      {/* Metric Tag */}
                      {project.metrics && (
                        <div className="mb-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#D7FF4F] bg-[#063C38]/70 border border-[#D7FF4F]/25">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#D7FF4F] shrink-0" />
                            <span className="truncate">{project.metrics}</span>
                          </span>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-[#D7FF4F] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Open live site: ${project.link}`}
                            className="p-1.5 rounded-lg bg-[#092B2B] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-[#063C38] hover:border-[#D7FF4F] transition-all shrink-0 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-[#A6ADAD] font-medium leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-[#063C38]/60">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-[#092B2B] text-white/90 border border-[#063C38]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Direct PDF & Report Actions inside Card Bottom Box */}
                    {(project.pdfUrl || project.excelData || project.category === 'SEO Audits') && (
                      <div
                        className="mt-4 pt-3 border-t border-[#063C38]/60 flex items-center justify-between gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setModalViewMode(project.pdfUrl ? 'pdf' : 'image');
                            setSelectedProject(project);
                          }}
                          className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-white bg-[#092B2B] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-[#D7FF4F]" />
                          <span>{project.pdfUrl ? 'View PDF' : 'View Report'}</span>
                        </button>
                        {project.pdfUrl ? (
                          <a
                            href={project.pdfUrl}
                            download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                            className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>PDF Report</span>
                          </a>
                        ) : (
                          <button
                            type="button"
                            onClick={() =>
                              downloadAuditPdf(
                                project.title,
                                project.link || 'https://any2digital.com/',
                                project.excelData,
                                project.image
                              )
                            }
                            className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <FileText className="w-3.5 h-3.5" />
                            <span>PDF Report</span>
                          </button>
                        )}
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel Dot Indicators */}
          <div className="flex items-center justify-center gap-2 mt-8">
            {tabProjects.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx ? 'w-8 bg-[#D7FF4F]' : 'w-2.5 bg-[#063C38] hover:bg-[#092B2B]'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          {/* Call-to-action bar */}
          <div className="mt-12 text-center">
            <button
              onClick={() => onOpenContact(activeTab === 'Websites' ? 'WordPress Website Design' : activeTab === 'SEO Audits' ? 'SEO' : 'Social Media Marketing')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-xl shadow-black/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#050B0D]" />
              <span>Request a Similar {activeTab === 'Websites' ? 'Website' : activeTab === 'SEO Audits' ? 'SEO Audit' : 'Social Media Plan'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Case Study / Project Details Modal */}
      {selectedProject && (
        <div
          id="project-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#050B0D]/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            id="project-detail-modal-container"
            className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-[#092B2B] border border-[#063C38] shadow-2xl shadow-black/80 text-left my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              id="close-project-modal-btn"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-[#050B0D] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/25 hover:border-[#D7FF4F] shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
              aria-label="Close project view"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 transition-colors" />
            </button>

            <div className="overflow-y-auto p-5 sm:p-8 flex-1">
              {(selectedProject.pdfUrl || selectedProject.excelData) && (
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-[#050B0D]/80 p-2 rounded-2xl border border-[#063C38]">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.pdfUrl && (
                      <button
                        type="button"
                        onClick={() => setModalViewMode('pdf')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          modalViewMode === 'pdf'
                            ? 'bg-[#D7FF4F] text-[#050B0D] shadow-lg'
                            : 'text-[#A6ADAD] hover:text-white'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5" />
                        <span>PDF Audit Document</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setModalViewMode('image')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        modalViewMode === 'image'
                          ? 'bg-[#063C38] text-white shadow-md'
                          : 'text-[#A6ADAD] hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-[#D7FF4F]" />
                      <span>Visual Dashboard Image</span>
                    </button>
                    {selectedProject.excelData && (
                      <button
                        type="button"
                        onClick={() => setModalViewMode('excel')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          modalViewMode === 'excel'
                            ? 'bg-[#D7FF4F] text-[#050B0D] shadow-lg'
                            : 'text-[#D7FF4F] hover:text-white'
                        }`}
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5" />
                        <span>Audit Sheet ({selectedProject.excelData.fileName})</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => triggerImageUploadFor(selectedProject.id, e)}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#063C38] hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/15 transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Upload or replace image with a screenshot"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload Screenshot</span>
                  </button>
                </div>
              )}

              {selectedProject.pdfUrl && modalViewMode === 'pdf' ? (
                <div className="w-full rounded-2xl overflow-hidden mb-6 bg-[#050B0D] border border-[#063C38] shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#063C38]/70 border-b border-[#063C38]">
                    <span className="text-xs font-bold text-white flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-[#D7FF4F]" />
                      <span>4-Page SEO Audit PDF Report</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={selectedProject.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#050B0D] hover:bg-[#092B2B] text-white border border-white/25 flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3 text-[#D7FF4F]" />
                        <span>Open PDF</span>
                      </a>
                      <a
                        href={selectedProject.pdfUrl}
                        download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                        className="px-3 py-1 rounded-lg text-xs font-bold bg-[#D7FF4F] hover:bg-[#c5f035] text-[#050B0D] flex items-center gap-1"
                      >
                        <FileText className="w-3 h-3" />
                        <span>Download PDF</span>
                      </a>
                    </div>
                  </div>
                  <iframe
                    src={selectedProject.pdfUrl}
                    title={selectedProject.title}
                    className="w-full h-[55vh] bg-white"
                  />
                </div>
              ) : selectedProject.excelData && modalViewMode === 'excel' ? (
                <ExcelSheetViewer
                  data={selectedProject.excelData}
                  onUpdateData={(newData) => handleUpdateProjectExcelData(selectedProject.id, newData)}
                  onUploadImageClick={() => triggerImageUploadFor(selectedProject.id)}
                />
              ) : (
                <div className="relative w-full rounded-2xl overflow-hidden mb-6 bg-[#050B0D] border border-[#063C38] flex items-center justify-center">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[55vh] object-contain object-center rounded-xl"
                  />
                </div>
              )}

              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-[#050B0D] bg-[#D7FF4F]">
                  {selectedProject.category}
                </span>
                {selectedProject.metrics && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-[#D7FF4F] bg-[#063C38] border border-[#D7FF4F]/30">
                    {selectedProject.metrics}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-[#A6ADAD] mb-6 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-[#D7FF4F] uppercase tracking-wider mb-2">
                  Included Core Capabilities
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-[#050B0D] border border-[#063C38] text-white"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#D7FF4F]" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal actions */}
              <div className="pt-4 border-t border-[#063C38] flex flex-col sm:flex-row items-center justify-between gap-3">
                {selectedProject.link ? (
                  <div className="w-full sm:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#050B0D] hover:bg-[#063C38] shadow-lg border border-white/35 hover:border-[#D7FF4F] hover:text-[#D7FF4F] transition-all flex items-center justify-center gap-2 cursor-pointer group"
                    >
                      <span>
                        {selectedProject.link.includes('any2digital')
                          ? 'Visit Any2Digital Website'
                          : selectedProject.link.includes('shantisahyog')
                          ? 'Visit Shanti Sahyog Website'
                          : selectedProject.category === 'Websites'
                          ? 'Visit Live Website'
                          : selectedProject.category === 'Socia Media Pages'
                          ? selectedProject.id.includes('youtube')
                            ? 'Visit YouTube Channel'
                            : selectedProject.id.includes('facebook')
                            ? 'Visit Brandnex Page'
                            : 'Visit Instagram Page'
                          : 'Open Live Link'}
                      </span>
                      <ExternalLink className="w-4 h-4 text-[#D7FF4F] group-hover:translate-x-0.5 transition-transform" />
                    </a>
                    <span className="text-[11px] text-[#A6ADAD] font-mono truncate max-w-[220px]">
                      {selectedProject.link.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-[#A6ADAD] font-medium">
                    {selectedProject.category === 'SEO Audits'
                      ? 'Technical SEO & Ranking Case Study'
                      : 'Crafted by Khushi Ved Prakash'}
                  </p>
                )}
                <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
                  {selectedProject.pdfUrl ? (
                    <a
                      href={selectedProject.pdfUrl}
                      download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#063C38] hover:bg-[#092B2B] border border-[#D7FF4F]/40 shadow-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-[#D7FF4F]" />
                      <span>Download PDF</span>
                    </a>
                  ) : (selectedProject.excelData || selectedProject.category === 'SEO Audits') && (
                    <button
                      type="button"
                      onClick={() =>
                        downloadAuditPdf(
                          selectedProject.title,
                          selectedProject.link || 'https://any2digital.com/',
                          selectedProject.excelData,
                          selectedProject.image
                        )
                      }
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-[#063C38] hover:bg-[#092B2B] border border-[#D7FF4F]/40 shadow-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-[#D7FF4F]" />
                      <span>Download PDF</span>
                    </button>
                  )}
                  <button
                    type="button"
                    id="btn-bottom-close-project-modal"
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-white bg-[#050B0D] hover:bg-[#063C38] border border-white/25 hover:border-[#D7FF4F] transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <X className="w-4 h-4 text-[#D7FF4F]" />
                    <span>Close Screen</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      onOpenContact(selectedProject.title);
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-lg shadow-black/40 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <span>Inquire About Similar Project</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>

          </div>
        </div>
      )}

      {/* Hidden File Input */}
      <input
        ref={fileInputRef}
        type="file"
        id="portfolio-image-upload-input"
        accept="image/*"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* Image Cropper Modal */}
      <ImageCropperModal
        isOpen={!!cropperTarget}
        imageUrl={cropperTarget?.imageUrl || null}
        imageTitle={cropperTarget?.title || 'Project Screenshot'}
        onClose={() => setCropperTarget(null)}
        onApplyCrop={handleApplyCrop}
      />

    </section>
  );
};
