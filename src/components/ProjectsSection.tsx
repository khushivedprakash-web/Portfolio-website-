import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, Sparkles, X, CheckCircle2, ArrowRight, Plus, Camera, Upload, RotateCcw, Image as ImageIcon, Crop } from 'lucide-react';
import { portfolioProjects } from '../data/portfolioData';
import { ProjectItem } from '../types';
import { AddProjectModal } from './AddProjectModal';
import { ImageCropperModal } from './ImageCropperModal';

interface ProjectsSectionProps {
  onOpenContact: (presetService?: string) => void;
}

type CategoryType = 'Websites' | 'SEO Audits' | 'Socia Media Pages';

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<CategoryType>('Websites');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [isAddModalOpen, setIsAddModalOpen] = useState<boolean>(false);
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
      const saved = localStorage.getItem('khushi_portfolio_projects_v2');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((p: ProjectItem) => {
            if (p.id === 'social-instagram-1' || p.id === 'social-instagram-2') {
              return { ...p, link: 'https://www.instagram.com/khushivedprakash_youtuber?stkn=OXRsN3BqOGk0cjI2' };
            }
            return p;
          });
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
      localStorage.setItem('khushi_portfolio_projects_v2', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save portfolio to storage', e);
    }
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
          </div>

          {/* Action Bar: Add Project / Image + Reset */}
          <div className="flex flex-wrap items-center justify-center gap-3 mt-6">
            <button
              id="add-new-project-image-btn"
              onClick={() => setIsAddModalOpen(true)}
              className="px-5 py-2 rounded-full text-xs sm:text-sm font-bold bg-pink-600 hover:bg-pink-500 text-white border border-pink-400/50 shadow-lg shadow-pink-950 flex items-center gap-2 transition-all hover:scale-105 active:scale-95 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add Images & Projects</span>
            </button>
            <button
              id="reset-portfolio-projects-btn"
              onClick={handleResetToDefaults}
              className="px-4 py-2 rounded-full text-xs font-semibold bg-purple-950/80 hover:bg-purple-900 text-purple-300 border border-purple-800/60 transition-colors cursor-pointer flex items-center gap-1.5"
              title="Reset portfolio projects and images back to defaults"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Defaults</span>
            </button>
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
                  onClick={() => setSelectedProject(project)}
                  className="group relative flex flex-col bg-black rounded-xl overflow-hidden border border-purple-900/60 hover:border-pink-500/80 shadow-2xl shadow-black/60 hover:shadow-pink-950/40 transition-all duration-300 cursor-pointer transform hover:-translate-y-1"
                >
                  {/* Image Preview Container - Aspect 16:9 matches the exact 1376x768 resolution */}
                  <div className="relative aspect-video w-full overflow-hidden bg-neutral-950 border-b border-purple-900/40">
                    <img
                      id={`project-img-${project.id}`}
                      src={project.image}
                      alt={project.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                    />

                    {/* Overlay info on hover */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end justify-between p-3.5">
                      <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-black/85 text-purple-200 border border-purple-700/50 backdrop-blur-sm pointer-events-none">
                        {project.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="text-xs font-bold px-3 py-1.5 rounded-full bg-pink-600 hover:bg-pink-500 text-white border border-pink-400/60 shadow-lg flex items-center gap-1.5 transition-all hover:scale-105 cursor-pointer"
                            title={project.category === 'Socia Media Pages' ? 'Visit Social Media Page' : 'Visit Live Website'}
                          >
                            <span>Visit</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        <span className="text-xs font-semibold px-3 py-1.5 rounded-full bg-purple-900/90 text-purple-200 border border-purple-700/50 shadow-md flex items-center gap-1 pointer-events-none">
                          <span>Details</span>
                          <ArrowRight className="w-3 h-3" />
                        </span>
                      </div>
                    </div>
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
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200"
          onClick={() => setSelectedProject(null)}
        >
          <div
            id="project-detail-modal-container"
            className="relative w-full max-w-2xl rounded-3xl bg-[#140728] border border-purple-700/50 p-6 sm:p-8 shadow-2xl shadow-purple-950 overflow-hidden text-left"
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

            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-6 bg-black border border-purple-800/50">
              <img
                src={selectedProject.image}
                alt={selectedProject.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover object-center"
              />
            </div>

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
                      {selectedProject.category === 'Websites'
                        ? 'Visit Live Website'
                        : selectedProject.category === 'Socia Media Pages'
                        ? selectedProject.id.includes('youtube')
                          ? 'Visit YouTube Channel'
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
                <p className="text-xs text-purple-300">
                  Crafted by Khushi Ved Prakash
                </p>
              )}
              <div className="flex flex-col sm:flex-row items-center gap-2.5 w-full sm:w-auto">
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

      {/* Add Project and Image Modal */}
      <AddProjectModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddProject={handleAddProject}
        defaultCategory={activeTab}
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
