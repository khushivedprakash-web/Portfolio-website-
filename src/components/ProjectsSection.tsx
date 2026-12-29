import React, { useState, useRef, useEffect, useMemo } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Sparkles,
  X,
  CheckCircle2,
  ArrowRight,
  Upload,
  Image as ImageIcon,
  FileSpreadsheet,
  FileText,
  Instagram,
} from 'lucide-react';
import { portfolioProjects, personalInfo } from '../data/portfolioData';
import { ProjectItem, ExcelSheetData } from '../types';
import { ImageCropperModal } from './ImageCropperModal';
import { ExcelSheetViewer } from './ExcelSheetViewer';
import { downloadAuditPdf } from '../utils/generateAuditPdf';
import worldMapBg from '../assets/images/portfolio_worldmap_dots_1798564563165.jpg';

interface ProjectsSectionProps {
  onOpenContact: (presetService?: string) => void;
}

type CategoryType = 'Websites' | 'SEO Audits' | 'Socia Media Pages';
type ViewportTier = 'mobile' | 'tablet' | 'desktop';

// Ensures AI Humanizer is centered with Brandnex (left inner) & Dentist Solutions (right inner)
const WEBSITE_COVERFLOW_ORDER = [
  'typing-master',
  'any2digital-website',
  'ai-humanizer',
  'brandnex-dentists-landing',
  'computer-coaching',
];

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ onOpenContact }) => {
  const [activeTab, setActiveTab] = useState<CategoryType>('Websites');
  const [currentIndex, setCurrentIndex] = useState<number>(2);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [modalViewMode, setModalViewMode] = useState<'image' | 'excel' | 'pdf'>('excel');
  const [cardViewModes, setCardViewModes] = useState<Record<string, 'image' | 'excel'>>({});
  const [notification, setNotification] = useState<string | null>(null);
  const [viewportTier, setViewportTier] = useState<ViewportTier>(() => {
    if (typeof window === 'undefined') return 'desktop';
    if (window.innerWidth < 640) return 'mobile';
    if (window.innerWidth < 1024) return 'tablet';
    return 'desktop';
  });

  const [cropperTarget, setCropperTarget] = useState<{
    projectId: string;
    imageUrl: string;
    title: string;
  } | null>(null);

  const carouselTrackRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const activeProjectIdForImageRef = useRef<string | null>(null);
  const touchStartXRef = useRef<number | null>(null);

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
                  image:
                    p.id.startsWith('social-') ||
                    ((p.id === 'any2digital-website' ||
                      p.id === 'brandnex-dentists-landing' ||
                      p.id.startsWith('seo-audit-')) &&
                      !p.image?.startsWith('data:')) ||
                    !p.image
                      ? defaultMatch.image
                      : p.image,
                  link: defaultMatch.link || p.link,
                  description: defaultMatch.description,
                  metrics: defaultMatch.metrics,
                  tags: defaultMatch.tags,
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

  useEffect(() => {
    const updateTier = () => {
      if (window.innerWidth < 640) setViewportTier('mobile');
      else if (window.innerWidth < 1024) setViewportTier('tablet');
      else setViewportTier('desktop');
    };
    window.addEventListener('resize', updateTier);
    return () => window.removeEventListener('resize', updateTier);
  }, []);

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

  const tabProjects = useMemo(() => {
    const filtered = projects.filter((p) => p.category === activeTab);
    if (activeTab === 'Websites') {
      return [...filtered].sort((a, b) => {
        const idxA = WEBSITE_COVERFLOW_ORDER.indexOf(a.id);
        const idxB = WEBSITE_COVERFLOW_ORDER.indexOf(b.id);
        const rankA = idxA === -1 ? 999 : idxA;
        const rankB = idxB === -1 ? 999 : idxB;
        return rankA - rankB;
      });
    }
    return filtered;
  }, [projects, activeTab]);

  const handleTabChange = (tab: CategoryType) => {
    setActiveTab(tab);
    if (tab === 'Websites') {
      const centerIdx = projects
        .filter((p) => p.category === 'Websites')
        .sort((a, b) => {
          const iA = WEBSITE_COVERFLOW_ORDER.indexOf(a.id);
          const iB = WEBSITE_COVERFLOW_ORDER.indexOf(b.id);
          return (iA === -1 ? 999 : iA) - (iB === -1 ? 999 : iB);
        })
        .findIndex((p) => p.id === 'ai-humanizer');
      setCurrentIndex(centerIdx >= 0 ? centerIdx : 0);
    } else {
      setCurrentIndex(0);
    }
  };

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, tabProjects.length - 1) : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= tabProjects.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    if (tabProjects.length > 0 && currentIndex >= tabProjects.length) {
      setCurrentIndex(0);
    }
  }, [tabProjects.length, currentIndex]);

  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    touchStartXRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: React.TouchEvent<HTMLDivElement>) => {
    if (touchStartXRef.current === null) return;
    const diff = e.changedTouches[0].clientX - touchStartXRef.current;
    touchStartXRef.current = null;
    if (Math.abs(diff) > 45) {
      if (diff > 0) prevSlide();
      else nextSlide();
    }
  };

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
      setNotification('Please upload a valid image file (PNG, JPG, WebP, etc.).');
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
    const updated = projects.map((p) =>
      p.id === projectId ? { ...p, image: croppedDataUrl } : p
    );
    saveProjects(updated);
    setSelectedProject((prev) =>
      prev && prev.id === projectId ? { ...prev, image: croppedDataUrl } : prev
    );
    setNotification('Cropped image applied successfully!');
    setCropperTarget(null);
  };

  // Compute circular shortest signed offset from currentIndex
  const getRelativeOffset = (idx: number, active: number, total: number) => {
    if (total <= 1) return 0;
    let diff = idx - active;
    if (diff > total / 2) diff -= total;
    if (diff < -total / 2) diff += total;
    return diff;
  };

  const getCoverflowCardStyle = (offset: number): React.CSSProperties => {
    const abs = Math.abs(offset);
    const sign = offset < 0 ? -1 : 1;

    const offsets =
      viewportTier === 'mobile'
        ? { x1: 52, x2: 86, z1: -70, z2: -150, s1: 0.87, s2: 0.76, r1: 12, r2: 18, o1: 0.6, o2: 0.28 }
        : viewportTier === 'tablet'
        ? { x1: 185, x2: 310, z1: -65, z2: -165, s1: 0.85, s2: 0.72, r1: 16, r2: 24, o1: 0.9, o2: 0.58 }
        : { x1: 245, x2: 435, z1: -75, z2: -185, s1: 0.87, s2: 0.74, r1: 17, r2: 26, o1: 0.95, o2: 0.76 };

    if (abs === 0) {
      return {
        transform: 'translate(-50%, -50%) translate3d(0px, 0px, 55px) scale(1) rotateY(0deg)',
        zIndex: 40,
        opacity: 1,
        filter: 'brightness(1)',
        boxShadow: '0 32px 95px rgba(0, 0, 0, 0.82), 0 0 0 1px rgba(215, 255, 79, 0.28)',
      };
    }

    if (abs === 1) {
      return {
        transform: `translate(-50%, -50%) translate3d(${sign * offsets.x1}px, 8px, ${offsets.z1}px) scale(${offsets.s1}) rotateY(${-sign * offsets.r1}deg)`,
        zIndex: 28,
        opacity: offsets.o1,
        filter: 'brightness(0.86)',
        boxShadow: '0 22px 60px rgba(0, 0, 0, 0.72)',
      };
    }

    if (abs === 2) {
      return {
        transform: `translate(-50%, -50%) translate3d(${sign * offsets.x2}px, 18px, ${offsets.z2}px) scale(${offsets.s2}) rotateY(${-sign * offsets.r2}deg)`,
        zIndex: 14,
        opacity: offsets.o2,
        filter: 'brightness(0.68)',
        boxShadow: '0 16px 40px rgba(0, 0, 0, 0.65)',
      };
    }

    return {
      transform: `translate(-50%, -50%) translate3d(${sign * (offsets.x2 + 120)}px, 24px, -240px) scale(0.62) rotateY(${-sign * 30}deg)`,
      zIndex: 5,
      opacity: 0,
      pointerEvents: 'none',
    };
  };

  const openProjectModal = (project: ProjectItem) => {
    setModalViewMode(project.pdfUrl ? 'pdf' : project.excelData ? 'excel' : 'image');
    setSelectedProject(project);
  };

  const useCoverflow = tabProjects.length >= 3;

  return (
    <section
      id="portfolio"
      className="relative py-20 sm:py-24 lg:py-28 bg-[#050B0D] text-white overflow-x-hidden border-t border-[#063C38]"
    >
      {/* Textured Dark Background with Subtle Dot-Matrix World Map */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
      >
        <img
          src={worldMapBg}
          alt=""
          className="w-full h-full object-cover object-center opacity-55"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-[#050B0D]/90 via-[#050B0D]/45 to-[#050B0D]/95" />
        {/* Warm bronze + deep emerald cinematic ambient backlighting */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[48rem] h-[24rem] rounded-full bg-[radial-gradient(ellipse_at_center,rgba(148,108,68,0.22),rgba(6,60,56,0.28)_48%,transparent_75%)] blur-[70px]" />
      </div>

      {/* Subtle top-right social presentation icon */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20">
        <div className="flex justify-end mb-2 sm:mb-0 sm:absolute sm:top-0 sm:right-8">
          <a
            href={personalInfo.socials.instagram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Khushi on Instagram"
            title="Instagram Portfolio"
            className="w-9 h-9 rounded-full bg-[#050B0D]/70 hover:bg-[#D7FF4F] text-white/85 hover:text-[#050B0D] border border-white/15 hover:border-[#D7FF4F] backdrop-blur-md flex items-center justify-center transition-all duration-200"
          >
            <Instagram className="w-4 h-4" />
          </a>
        </div>

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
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

          {/* Filter Tabs */}
          <div
            id="portfolio-filter-tabs"
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mt-7"
          >
            {tabs.map((tab) => {
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  id={`tab-${tab.id.toLowerCase().replace(/\s+/g, '-')}`}
                  type="button"
                  onClick={() => handleTabChange(tab.id)}
                  className={`px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border ${
                    isActive
                      ? 'bg-[#D7FF4F] text-[#050B0D] border-[#D7FF4F] shadow-xl shadow-black/40 scale-105'
                      : 'bg-[#050B0D]/75 text-white border-white/25 hover:border-[#D7FF4F] hover:text-[#D7FF4F] backdrop-blur-sm'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <a
              href="#certificates"
              id="tab-certificates-link"
              className="px-5 sm:px-7 py-2 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all duration-200 cursor-pointer border bg-[#092B2B]/80 text-white border-[#063C38] hover:bg-[#063C38] hover:text-[#D7FF4F] hover:border-[#D7FF4F] flex items-center gap-1.5 backdrop-blur-sm"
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
                type="button"
                onClick={() => setNotification(null)}
                className="ml-1 p-0.5 rounded-full hover:bg-[#092B2B] text-[#D7FF4F] hover:text-white transition-colors cursor-pointer"
                title="Dismiss"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Carousel Showcase Container */}
        <div className="relative mt-4 sm:mt-6">
          {/* Far Left Circular Arrow */}
          <button
            id="portfolio-carousel-prev-btn"
            type="button"
            onClick={prevSlide}
            className="absolute left-0 sm:left-2 lg:left-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#050B0D]/80 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/40 hover:border-[#D7FF4F] flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="Previous work item"
            title="Previous Project"
          >
            <ChevronLeft className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
          </button>

          {/* Far Right Circular Arrow */}
          <button
            id="portfolio-carousel-next-btn"
            type="button"
            onClick={nextSlide}
            className="absolute right-0 sm:right-2 lg:right-4 top-1/2 -translate-y-1/2 z-50 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#050B0D]/80 hover:bg-[#D7FF4F] text-white hover:text-[#050B0D] border border-white/40 hover:border-[#D7FF4F] flex items-center justify-center shadow-2xl shadow-black/80 transition-all duration-200 hover:scale-110 active:scale-95 cursor-pointer backdrop-blur-md"
            aria-label="Next work item"
            title="Next Project"
          >
            <ChevronRight className="w-5 h-5 sm:w-6 sm:h-6 stroke-[2.2]" />
          </button>

          {useCoverflow ? (
            /* 3D Layered Horizontal Overlapping Coverflow Stage */
            <div
              ref={carouselTrackRef}
              id="portfolio-carousel-track"
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="relative w-full h-[465px] sm:h-[495px] lg:h-[520px] select-none"
              style={{ perspective: '1400px' }}
            >
              <div
                className="relative w-full h-full"
                style={{ transformStyle: 'preserve-3d' }}
              >
                {tabProjects.map((project, idx) => {
                  const offset = getRelativeOffset(idx, currentIndex, tabProjects.length);
                  const isCenter = offset === 0;
                  const cardStyle = getCoverflowCardStyle(offset);
                  const isWebsiteCard = project.category === 'Websites';

                  return (
                    <article
                      key={project.id}
                      id={`carousel-item-${project.id}`}
                      onClick={() => {
                        if (isCenter) {
                          openProjectModal(project);
                        } else {
                          setCurrentIndex(idx);
                        }
                      }}
                      style={{
                        ...cardStyle,
                        position: 'absolute',
                        top: '50%',
                        left: '50%',
                        transition:
                          'transform 620ms cubic-bezier(0.22, 1, 0.36, 1), opacity 480ms ease, filter 480ms ease, box-shadow 480ms ease',
                      }}
                      className={`group w-[290px] sm:w-[345px] lg:w-[385px] rounded-2xl overflow-hidden bg-white text-[#081214] flex flex-col cursor-pointer ${
                        isCenter ? 'ring-1 ring-[#D7FF4F]/40' : 'ring-1 ring-black/15'
                      }`}
                    >
                      {/* Top Rounded Website Screenshot Preview */}
                      <div className="relative w-full h-[195px] sm:h-[218px] lg:h-[235px] overflow-hidden bg-[#F1F4F4] border-b border-black/10 shrink-0">
                        <img
                          id={`project-img-${project.id}`}
                          src={project.image}
                          alt={project.title}
                          referrerPolicy="no-referrer"
                          className={`w-full h-full transition-transform duration-700 ease-out ${
                            isWebsiteCard
                              ? 'object-cover object-top'
                              : 'object-contain object-center bg-[#091214]'
                          } ${isCenter ? 'group-hover:scale-[1.03]' : ''}`}
                          draggable={false}
                        />
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/12 to-transparent"
                        />
                      </div>

                      {/* Crisp White Card Details */}
                      <div className="p-4 sm:p-5 bg-white flex flex-col justify-between flex-1 text-left">
                        <div>
                          <div className="flex items-start justify-between gap-2 mb-1.5">
                            <h3 className="text-[15px] sm:text-lg font-extrabold text-[#071316] leading-snug line-clamp-2 group-hover:text-[#063C38] transition-colors">
                              {project.title}
                            </h3>
                            {project.link && isCenter && (
                              <a
                                href={project.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                title={`Open live site: ${project.link}`}
                                className="p-1.5 rounded-lg bg-[#EEF4F2] hover:bg-[#063C38] text-[#063C38] hover:text-[#D7FF4F] border border-[#063C38]/15 transition-all shrink-0 cursor-pointer"
                              >
                                <ExternalLink className="w-3.5 h-3.5" />
                              </a>
                            )}
                          </div>

                          <p className="text-xs sm:text-[13px] text-[#4A575A] leading-relaxed line-clamp-3">
                            {project.description}
                          </p>
                        </div>

                        {/* Metadata Pill Tags */}
                        {project.tags && project.tags.length > 0 && (
                          <div className="flex flex-wrap gap-1.5 mt-3.5 pt-3 border-t border-black/8">
                            {project.tags.slice(0, 5).map((tag, tIdx) => (
                              <span
                                key={tIdx}
                                className={`text-[10px] sm:text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                  tIdx === 0 && isCenter
                                    ? 'bg-[#063C38] text-[#D7FF4F] border-[#063C38]'
                                    : 'bg-[#F1F5F4] text-[#0A2624] border-[#063C38]/15'
                                }`}
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          ) : (
            /* Clean Crisp White Side-by-Side Deck for 2 SEO Audit Cards */
            <div
              id="portfolio-carousel-track"
              className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8 max-w-5xl mx-auto px-2 sm:px-10 py-4 items-stretch"
            >
              {tabProjects.map((project, idx) => (
                <article
                  key={project.id}
                  id={`carousel-item-${project.id}`}
                  onClick={() => {
                    setCurrentIndex(idx);
                    openProjectModal(project);
                  }}
                  className={`group relative flex flex-col bg-white text-[#081214] rounded-2xl overflow-hidden shadow-2xl shadow-black/75 transition-all duration-300 cursor-pointer hover:-translate-y-1.5 ${
                    currentIndex === idx
                      ? 'ring-2 ring-[#D7FF4F]/70'
                      : 'ring-1 ring-black/15 hover:ring-[#D7FF4F]/50'
                  }`}
                >
                  {/* Image / Excel Preview Container */}
                  <div className="relative aspect-video w-full overflow-hidden bg-[#0A1315] border-b border-black/10 flex items-center justify-center">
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

                    {/* Excel / Image Toggle */}
                    {project.excelData && (
                      <div
                        className="absolute top-2.5 right-2.5 z-20 flex items-center bg-[#050B0D]/90 rounded-md border border-[#063C38] p-0.5 shadow-lg backdrop-blur-sm"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            setCardViewModes((prev) => ({ ...prev, [project.id]: 'image' }))
                          }
                          className={`px-2 py-0.5 text-[10px] font-bold rounded transition-colors cursor-pointer ${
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
                          onClick={() =>
                            setCardViewModes((prev) => ({ ...prev, [project.id]: 'excel' }))
                          }
                          className={`px-2 py-0.5 text-[10px] font-bold rounded flex items-center gap-1 transition-colors cursor-pointer ${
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

                  {/* Card Details */}
                  <div className="p-5 sm:p-6 bg-white flex flex-col flex-grow justify-between text-left">
                    <div>
                      {project.metrics && (
                        <div className="mb-2.5">
                          <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[11px] font-bold text-[#063C38] bg-[#E8F3EE] border border-[#063C38]/15">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#063C38] shrink-0" />
                            <span className="truncate">{project.metrics}</span>
                          </span>
                        </div>
                      )}

                      <div className="flex items-start justify-between gap-2 mb-2">
                        <h3 className="text-lg sm:text-xl font-extrabold text-[#071316] group-hover:text-[#063C38] transition-colors leading-snug">
                          {project.title}
                        </h3>
                        {project.link && (
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            title={`Open live site: ${project.link}`}
                            className="p-1.5 rounded-lg bg-[#EEF4F2] hover:bg-[#063C38] text-[#063C38] hover:text-[#D7FF4F] border border-[#063C38]/15 transition-all shrink-0 cursor-pointer"
                          >
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                      <p className="text-sm text-[#4A575A] leading-relaxed line-clamp-3">
                        {project.description}
                      </p>
                    </div>

                    {project.tags && project.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-black/8">
                        {project.tags.map((tag, tIdx) => (
                          <span
                            key={tIdx}
                            className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-[#F1F5F4] text-[#0A2624] border border-[#063C38]/15"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Direct PDF & Report Actions */}
                    <div
                      className="mt-4 pt-3 border-t border-black/8 flex items-center justify-between gap-2"
                      onClick={(e) => e.stopPropagation()}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setModalViewMode(project.pdfUrl ? 'pdf' : 'image');
                          setSelectedProject(project);
                        }}
                        className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-[#050B0D] bg-[#EEF4F2] hover:bg-[#063C38] hover:text-white border border-[#063C38]/20 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <ImageIcon className="w-3.5 h-3.5" />
                        <span>{project.pdfUrl ? 'View PDF' : 'View Report'}</span>
                      </button>
                      {project.pdfUrl ? (
                        <a
                          href={project.pdfUrl}
                          download="Shanti_Sahyog_Humanised_SEO_Audit.pdf"
                          className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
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
                          className="flex-1 px-3 py-2 rounded-lg text-xs font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-sm transition-colors flex items-center justify-center gap-1.5 cursor-pointer active:scale-95"
                        >
                          <FileText className="w-3.5 h-3.5" />
                          <span>PDF Report</span>
                        </button>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}

          {/* Carousel Pagination Dots */}
          <div className="flex items-center justify-center gap-2 mt-6 sm:mt-8">
            {tabProjects.map((project, dotIdx) => (
              <button
                key={project.id}
                type="button"
                onClick={() => setCurrentIndex(dotIdx)}
                className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === dotIdx
                    ? 'w-8 bg-[#D7FF4F] shadow-[0_0_10px_rgba(215,255,79,0.5)]'
                    : 'w-2.5 bg-white/25 hover:bg-[#D7FF4F]/60'
                }`}
                aria-label={`Go to ${project.title}`}
              />
            ))}
          </div>

          {/* Call-to-action bar */}
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() =>
                onOpenContact(
                  activeTab === 'Websites'
                    ? 'WordPress Website Design'
                    : activeTab === 'SEO Audits'
                    ? 'SEO'
                    : 'Social Media Marketing'
                )
              }
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-sm sm:text-base font-bold text-[#050B0D] bg-[#D7FF4F] hover:bg-[#c5f035] shadow-xl shadow-black/40 hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#050B0D]" />
              <span>
                Request a Similar{' '}
                {activeTab === 'Websites'
                  ? 'Website'
                  : activeTab === 'SEO Audits'
                  ? 'SEO Audit'
                  : 'Social Media Plan'}
              </span>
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
              type="button"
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
                  onUpdateData={(newData) =>
                    handleUpdateProjectExcelData(selectedProject.id, newData)
                  }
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
                  ) : (
                    (selectedProject.excelData || selectedProject.category === 'SEO Audits') && (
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
                    )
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
                    type="button"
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
