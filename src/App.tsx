/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { ServicesSection } from './components/ServicesSection';
import { EducationExperienceSection } from './components/EducationExperienceSection';
import { ToolsSection } from './components/ToolsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { ContactModal } from './components/ContactModal';
import { ResumeModal } from './components/ResumeModal';
import { BackToTop } from './components/BackToTop';

export default function App() {
  const [isContactOpen, setIsContactOpen] = useState(false);
  const [isResumeOpen, setIsResumeOpen] = useState(false);
  const [selectedServiceForContact, setSelectedServiceForContact] = useState<string | undefined>(undefined);

  useEffect(() => {
    if (isContactOpen || isResumeOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isContactOpen, isResumeOpen]);

  const handleOpenContact = (presetService?: unknown) => {
    setSelectedServiceForContact(typeof presetService === 'string' ? presetService : undefined);
    setIsContactOpen(true);
  };

  const handleCloseContact = () => {
    setIsContactOpen(false);
    setSelectedServiceForContact(undefined);
  };

  const handleOpenResume = () => {
    setIsResumeOpen(true);
  };

  const handleCloseResume = () => {
    setIsResumeOpen(false);
  };

  return (
    <div className="min-h-screen bg-[#050B0D] text-white flex flex-col selection:bg-[#D7FF4F] selection:text-[#050B0D]">
      {/* Top sticky navigation */}
      <Navbar onOpenContact={handleOpenContact} onOpenResume={handleOpenResume} />

      {/* Main Content Sections faithfully matching the uploaded screenshots */}
      <main className="flex-grow">
        {/* Screenshot 4: Hero Section with "I am khushi", "DIGITAL MARKETER", portrait, socials & CTA buttons */}
        <HeroSection
          onOpenContact={handleOpenContact}
          onOpenResume={handleOpenResume}
        />

        {/* Screenshot 2: About Me Section with pink gown portrait, 20+/10+/5+ stats & "Connect with Me" */}
        <AboutSection
          onOpenContact={handleOpenContact}
        />

        {/* Screenshot 1 & 5: My Services Section with 6 cards and 3D emblems */}
        <ServicesSection
          onOpenContact={handleOpenContact}
        />

        {/* Screenshot 3: Education & Experience Section with futuristic node timeline & cards */}
        <EducationExperienceSection />

        {/* Tools I Use: 12 Circular Badges matching uploaded screenshot */}
        <ToolsSection />

        {/* Work / Case Studies Showcase (20+ AI Sites, 10+ WordPress, SEO Audits) */}
        <ProjectsSection
          onOpenContact={handleOpenContact}
        />

        {/* Certificates Section matching uploaded image with HubSpot Academy Carousel */}
        <CertificatesSection />

        {/* Contact Section & Footer */}
        <ContactSection
          presetService={selectedServiceForContact}
        />
      </main>

      {/* Signature Blue Back-To-Top button matching screenshots */}
      <BackToTop />

      {/* Interactive Contact & Hire Modal */}
      <ContactModal
        isOpen={isContactOpen}
        onClose={handleCloseContact}
        presetService={selectedServiceForContact}
      />

      {/* Interactive CV / Resume Viewer Modal */}
      <ResumeModal
        isOpen={isResumeOpen}
        onClose={handleCloseResume}
      />
    </div>
  );
}
