import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Sparkles, X, CheckCircle2, ArrowRight, Camera, Upload, Image as ImageIcon, Crop, FileSpreadsheet, FileText } from 'lucide-react';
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

  // State for Image Cropper modal
  const [cropperTarget, setCropperTarget] = useState<{
    projectId: string;
    imageUrl: string;
    title: string;
  } | null>(null);

  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeProjectIdForImageRef = useRef<string | null>(null);

  // Load projects from localStorage or default portfolio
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

  // Flash notification timer
  useEffect(() => {
    if (!notification) return;
    const timer = setTimeout(() => setNotification(null), 3000);
    return () => clearTimeout(timer);
  }, [notification]);

  // Tabs matching screenshots
  const tabs: { id: CategoryType; label: string }[] = [
    { id: 'Websites', label: 'Websites' },
    { id: 'SEO Audits', label: 'SEO Audits' },
    { id: 'Socia Media Pages', label: 'Socia Media Pages' },
  ];

  // Projects filtered by current tab
  const tabProjects = projects.filter((p) => p.category === activeTab);

  // Reset carousel index when switching tabs
  const handleTabChange = (tab: CategoryType) => {
    setActiveTab(tab);
    setCurrentIndex(0);
  };

  // Carousel navigation
  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, tabProjects.length - 1) : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= tabProjects.length - 1 ? 0 : prev + 1));
  };

  // Ensure currentIndex is within bounds when tab changes
  useEffect(() => {
    if (currentIndex >= tabProjects.length) {
      setCurrentIndex(0);
    }
  }, [tabProjects.length, currentIndex]);

  // Add new project
  const handleAddProject = (newProject: ProjectItem) => {
    const updated = [newProject, ...projects];
    saveProjects(updated);
    if (newProject.category === 'Websites' || newProject.category === 'SEO Audits' || newProject.category === 'Socia Media Pages') {
      setActiveTab(newProject.category as CategoryType);
    }
    setCurrentIndex(0);
    setNotification(`Added "${newProject.title}" with image to ${newProject.category}!`);
  };

  // Trigger file upload for a specific project
  const triggerImageUploadFor = (projectId: string, e?: React.MouseEvent) => {
    if (e) {
      e.stopPropagation();
    }
    activeProjectIdForImageRef.current = projectId;
    fileInputRef.current?.click();
  };

  // Handle image file input change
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

    // Reset input value so same file can be selected again if needed
    e.target.value = '';
  };

  // Apply crop results from ImageCropperModal
  const handleApplyCrop = (croppedDataUrl: string) => {
    if (!cropperTarget) return;
    const { projectId } = cropperTarget;
    const updated = projects.map((p) => (p.id === projectId ? { ...p, image: croppedDataUrl } : p));
    saveProjects(updated);
    setSelectedProject((prev) => (prev && prev.id === projectId ? { ...prev, image: croppedDataUrl } : prev));
    setNotification('Cropped image applied successfully!');
    setCropperTarget(null);
  };

  // Reset to original portfolio items
  const handleResetToDefaults = () => {
    if (window.confirm('Reset all projects and images back to default showcase?')) {
      localStorage.removeItem('khushi_portfolio_projects_v2');
      setProjects(portfolioProjects);
      setSelectedProject(null);
      setNotification('Reset portfolio images to default.');
    }
  };

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-28 bg-[#1f063b] text-white overflow-hidden border-t border-purple-900/40"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-purple-600/15 blur-[140px] pointer-events-none rounded-full" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[300px] bg-pink-600/10 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header matching Screenshot 1, 2, 3 */}
        <div className="text-center max-w-3xl mx-auto mb-10 sm:mb-12">
          <p
            id="portfolio-sublabel"
            className="text-xs sm:text-sm font-extrabold tracking-[0.25em] text-purple-200 uppercase mb-3 inline-block"
          >
            PORTFOLIO
          </p>
          <h2
            id="portfolio-heading"
            className="text-3xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight uppercase leading-tight"
          >
            MY RECENT WORK
          </h2>

          {/* Filter Pills matching Screenshot 1, 2, 3 */}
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
                      ? 'bg-white text-black border-white shadow-xl shadow-white/10 scale-105'
                      : 'bg-black/90 text-white border-white hover:bg-white/15'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="#certificates"
              id="tab-certificates-link"
              className="px-6 sm:px-8 py-2 sm:py-2.5 rounded-full text-sm sm:text-base font-bold transition-all duration-200 cursor-pointer border-2 bg-purple-950/60 text-purple-200 border-purple-600/50 hover:bg-pink-600 hover:text-white hover:border-pink-500 flex items-center gap-1.5"
            >
              <span>Certificates</span>
            </a>
          </div>

          {/* Toast Notification */}
          {notification && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-950/90 border border-emerald-500/50 text-emerald-200 text-xs font-medium animate-in fade-in slide-in-from-top-2 duration-200 shadow-lg">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
              <span>{notification}</span>
              <button
                onClick={() => setNotification(null)}
                className="ml-1 p-0.5 rounded-full hover:bg-emerald-900/60 text-emerald-400 hover:text-white transition-colors cursor-pointer"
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
            className="absolute -left-3 sm:-left-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/80 hover:bg-pink-600 text-white border-2 border-white/80 hover:border-pink-400 flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="Previous work item"
            title="Previous Project"
          >
            <ChevronLeft className="w-6 h-6 sm:w-7 sm:h-7 stroke-[2.5]" />
          </button>

          {/* Next Arrow Button */}
          <button
            id="portfolio-carousel-next-btn"
            onClick={nextSlide}
            className="absolute -right-3 sm:-right-6 top-1/2 -translate-y-1/2 z-30 w-11 h-11 sm:w-13 sm:h-13 rounded-full bg-black/80 hover:bg-pink-600 text-white border-2 border-white/80 hover:border-pink-400 flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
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
              {tabProjects.map((project, idx) => (
                <div
                  key={project.id}
                  id={`carousel-item-${project.id}`}
                  onClick={() => {
                    setModalViewMode(project.pdfUrl ? 'pdf' : project.excelData ? 'excel' : 'image');
                    setSelectedProject(project);
                  }}
                  className="group relative flex flex-col bg-black rounded-xl overflow-hidden border border-purple-900/60 hover:border-pink-500/80 shadow-2xl shadow-black/60 hover:shadow-pink-950/40 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                >
                  {/* Image Preview Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-black border-b border-purple-900/40 flex items-center justify-center">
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
                        className="absolute top-2 right-2 z-20 flex items-center bg-black/90 rounded-md border border-emerald-500/50 p-0.5 shadow-lg backdrop-blur-sm"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => setCardViewModes((prev) => ({ ...prev, [project.id]: 'image' }))}
                          className={`px-2 py-0.5 text-[10px] font-bold rounded transition-colors ${
                            cardViewModes[project.id] !== 'excel'
                              ? 'bg-purple-900 text-white shadow'
                              : 'text-neutral-400 hover:text-white'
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
                              ? 'bg-emerald-600 text-white shadow'
                              : 'text-emerald-400 hover:text-white'
                          }`}
                          title="View Excel Spreadsheet Data"
                        >
                          <FileSpreadsheet className="w-3 h-3 text-emerald-300" />
                          <span>Excel</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Card Bottom Box */}
                  <div className="p-5 sm:p-6 bg-[#07010e] flex flex-col flex-grow justify-between text-left">
                    <div>
                      {/* Metric Tag */}
                      {project.metrics && (
                        <div className="mb-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-emerald-300 bg-emerald-950/70 border border-emerald-500/30">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse shrink-0" />
                            <span className="truncate">{project.metrics}</span>
                          </span>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-pink-300 transition-colors leading-snug">
                          {project.title}
                        </h3>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Open live site: ${project.link}`}
                            className="p-1.5 rounded-lg bg-purple-950/80 hover:bg-pink-600 text-purple-300 hover:text-white border border-purple-800/60 transition-all shrink-0 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-neutral-200 font-medium leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {/* Tags */}
                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-purple-950/60">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded bg-purple-950/80 text-purple-200 border border-purple-800/40"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Direct PDF & Report Actions inside Card Bottom Box */}
                    {(project.pdfUrl || project.excelData || project.category === 'SEO Audits') && (
                      <div
                        className="mt-4 pt-3 border-t border-purple-950/60 flex items-center justify-between gap-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() => {
                            setModalViewMode(project.pdfUrl ? 'pdf' : 'image');
                            setSelectedProject(project);
                          }}
                          className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-purple-100 bg-purple-950/80 hover:bg-purple-900 border border-purple-700/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                        >
                          <ImageIcon className="w-3.5 h-3.5 text-pink-300" />
                          <span>{project.pdfUrl ? 'View PDF' : 'View Report'}</span>
                        </button>
                        {project.pdfUrl ? (
                          <a
                            href={project.pdfUrl}
                            download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                            className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-white bg-rose-700 hover:bg-rose-600 border border-rose-400/50 shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <FileText className="w-3.5 h-3.5 text-pink-100" />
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
                            className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-white bg-rose-700 hover:bg-rose-600 border border-rose-400/50 shadow-md transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                          >
                            <FileText className="w-3.5 h-3.5 text-pink-100" />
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
                  currentIndex === dotIdx ? 'w-8 bg-pink-500' : 'w-2.5 bg-purple-800/60 hover:bg-purple-600'
                }`}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          {/* Call-to-action bar */}
          <div className="mt-12 text-center">
            <button
              onClick={() => onOpenContact(activeTab === 'Websites' ? 'WordPress Website Design' : activeTab === 'SEO Audits' ? 'SEO' : 'Social Media Marketing')}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-white bg-gradient-to-r from-rose-600 via-pink-600 to-purple-600 hover:from-rose-500 hover:to-purple-500 shadow-xl shadow-pink-950/50 hover:shadow-pink-600/30 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span>Request a Similar {activeTab === 'Websites' ? 'Website' : activeTab === 'SEO Audits' ? 'SEO Audit' : 'Social Media Plan'}</span>
            </button>
          </div>

        </div>

      </div>

      {/* Case Study / Project Details Modal */}
      {selectedProject && (
        <div
          id="project-detail-modal-backdrop"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto"
          onClick={() => setSelectedProject(null)}
        >
          <div
            id="project-detail-modal-container"
            className="relative w-full max-w-3xl max-h-[92vh] flex flex-col rounded-3xl bg-[#140728] border border-purple-700/50 shadow-2xl shadow-purple-950 text-left my-auto overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Prominent Cross Button to leave current screen */}
            <button
              id="close-project-modal-btn"
              onClick={() => setSelectedProject(null)}
              className="absolute top-4 right-4 z-40 w-11 h-11 rounded-full flex items-center justify-center bg-black/85 hover:bg-pink-600 text-white border-2 border-purple-400/60 hover:border-pink-300 shadow-2xl transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md group"
              aria-label="Close project view"
              title="Close (Esc)"
            >
              <X className="w-5 h-5 text-purple-100 group-hover:text-white transition-colors" />
            </button>

            {/* Scrollable Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-8 flex-1">
              {/* If Project has PDF or Excel Data, offer tabs between PDF Document, Dashboard Screenshot & Live Excel Sheet */}
              {(selectedProject.pdfUrl || selectedProject.excelData) && (
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4 bg-purple-950/60 p-2 rounded-2xl border border-purple-800/40">
                  <div className="flex flex-wrap items-center gap-2">
                    {selectedProject.pdfUrl && (
                      <button
                        type="button"
                        onClick={() => setModalViewMode('pdf')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          modalViewMode === 'pdf'
                            ? 'bg-rose-600 text-white shadow-lg'
                            : 'text-rose-300 hover:text-white'
                        }`}
                      >
                        <FileText className="w-3.5 h-3.5 text-pink-200" />
                        <span>PDF Audit Document</span>
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => setModalViewMode('image')}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                        modalViewMode === 'image'
                          ? 'bg-purple-800 text-white shadow-md'
                          : 'text-purple-300 hover:text-white'
                      }`}
                    >
                      <ImageIcon className="w-3.5 h-3.5 text-purple-300" />
                      <span>Visual Dashboard Image</span>
                    </button>
                    {selectedProject.excelData && (
                      <button
                        type="button"
                        onClick={() => setModalViewMode('excel')}
                        className={`px-3.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                          modalViewMode === 'excel'
                            ? 'bg-emerald-600 text-white shadow-lg'
                            : 'text-emerald-400 hover:text-white'
                        }`}
                      >
                        <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-200" />
                        <span>Audit Sheet ({selectedProject.excelData.fileName})</span>
                      </button>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={(e) => triggerImageUploadFor(selectedProject.id, e)}
                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-purple-900/80 hover:bg-pink-600 text-purple-200 hover:text-white border border-purple-700/60 transition-colors flex items-center gap-1.5 cursor-pointer"
                    title="Upload or replace image with a screenshot"
                  >
                    <Upload className="w-3 h-3" />
                    <span>Upload Screenshot</span>
                  </button>
                </div>
              )}

              {selectedProject.pdfUrl && modalViewMode === 'pdf' ? (
                <div className="w-full rounded-2xl overflow-hidden mb-6 bg-[#0b0418] border border-purple-700/60 shadow-xl">
                  <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-purple-950/80 border-b border-purple-800/50">
                    <span className="text-xs font-bold text-pink-200 flex items-center gap-1.5">
                      <FileText className="w-4 h-4 text-rose-400" />
                      <span>4-Page SEO Audit PDF Report</span>
                    </span>
                    <div className="flex items-center gap-2">
                      <a
                        href={selectedProject.pdfUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-purple-900 hover:bg-purple-800 text-purple-100 border border-purple-700/60 flex items-center gap-1"
                      >
                        <ExternalLink className="w-3 h-3" />
                        <span>Open PDF</span>
                      </a>
                      <a
                        href={selectedProject.pdfUrl}
                        download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                        className="px-3 py-1 rounded-lg text-xs font-bold bg-rose-600 hover:bg-rose-500 text-white flex items-center gap-1"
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
                <div className="relative w-full rounded-2xl overflow-hidden mb-6 bg-black border border-purple-800/50 flex items-center justify-center">
                  <img
                    src={selectedProject.image}
                    alt={selectedProject.title}
                    referrerPolicy="no-referrer"
                    className="w-full h-auto max-h-[55vh] object-contain object-center rounded-xl"
                  />
                </div>
              )}

              <div className="flex items-center gap-2 mb-2">
                <span className="px-3 py-1 rounded-full text-xs font-bold text-pink-300 bg-pink-950/60 border border-pink-500/30">
                  {selectedProject.category}
                </span>
                {selectedProject.metrics && (
                  <span className="px-3 py-1 rounded-full text-xs font-semibold text-emerald-300 bg-emerald-950/60 border border-emerald-500/30">
                    {selectedProject.metrics}
                  </span>
                )}
              </div>

              <h3 className="text-2xl font-bold text-white mb-2">
                {selectedProject.title}
              </h3>

              <p className="text-sm sm:text-base text-purple-100/90 mb-6 leading-relaxed">
                {selectedProject.description}
              </p>

              {/* Tags */}
              <div className="mb-6">
                <p className="text-xs font-semibold text-purple-300 uppercase tracking-wider mb-2">
                  Included Core Capabilities
                </p>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.tags.map((tag, idx) => (
                    <span
                      key={idx}
                      className="flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-medium bg-purple-950 border border-purple-800 text-purple-200"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-pink-400" />
                      <span>{tag}</span>
                    </span>
                  ))}
                </div>
              </div>

              {/* Modal actions */}
              <div className="pt-4 border-t border-purple-900/40 flex flex-col sm:flex-row items-center justify-between gap-3">
                {selectedProject.link ? (
                  <div className="w-full sm:w-auto flex flex-col sm:flex-row items-start sm:items-center gap-2">
                    <a
                      href={selectedProject.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-pink-600 hover:bg-pink-500 shadow-lg shadow-pink-950 border border-pink-400/50 transition-all flex items-center justify-center gap-2 cursor-pointer group"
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
                      <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                    </a>
                    <span className="text-[11px] text-purple-300/80 font-mono truncate max-w-[220px]">
                      {selectedProject.link.replace(/^https?:\/\//, '')}
                    </span>
                  </div>
                ) : (
                  <p className="text-xs text-purple-300 font-medium">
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
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-rose-700 hover:bg-rose-600 border border-rose-400/50 shadow-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-pink-200" />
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
                      className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-rose-700 hover:bg-rose-600 border border-rose-400/50 shadow-lg transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                    >
                      <FileText className="w-4 h-4 text-pink-200" />
                      <span>Download PDF</span>
                    </button>
                  )}
                  <button
                    type="button"
                    id="btn-bottom-close-project-modal"
                    onClick={() => setSelectedProject(null)}
                    className="w-full sm:w-auto px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold text-purple-200 hover:text-white bg-purple-950/80 hover:bg-purple-900 border border-purple-800/60 transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                  >
                    <X className="w-4 h-4 text-pink-400" />
                    <span>Close Screen</span>
                  </button>
                  <button
                    onClick={() => {
                      setSelectedProject(null);
                      onOpenContact(selectedProject.title);
                    }}
                    className="w-full sm:w-auto px-6 py-2.5 rounded-full text-xs sm:text-sm font-bold text-white bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 shadow-lg shadow-pink-950 transition-all flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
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

      {/* Hidden File Input for Direct Image Upload / Replacement */}
      <input
        ref={fileInputRef}
        type="file"
        id="portfolio-image-upload-input"
        accept="image/*"
        className="hidden"
        onChange={handleFileInputChange}
      />

      {/* Image Cropper and Positioner Modal */}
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
