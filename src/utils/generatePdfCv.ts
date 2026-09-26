import { jsPDF } from 'jspdf';
import { personalInfo, educationData, experienceData, statsData } from '../data/portfolioData';

export function createCvPdfDocument(): jsPDF {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner Background
  doc.setFillColor(22, 10, 42); // #160a2a deep purple
  doc.rect(0, 0, pageWidth, 44, 'F');

  // Decorative Accent Line
  doc.setFillColor(225, 29, 72); // #e11d48 pink-600
  doc.rect(0, 43, pageWidth, 1.5, 'F');

  // Name
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(255, 255, 255);
  doc.text(personalInfo.fullName.toUpperCase(), margin, 17);

  // Subtitle / Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10.5);
  doc.setTextColor(244, 114, 182); // pink-400
  doc.text('DIGITAL MARKETER & WEB SPECIALIST', margin, 24);

  // Contact Info Row
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(220, 215, 235);
  const contactText = `Email: ${personalInfo.email}   |   Location: ${personalInfo.location}   |   College: ${personalInfo.educationInstitution}`;
  doc.text(contactText, margin, 32);

  const socialsText = `YouTube: @khushivedprakash   |   Services: WordPress, AI Websites, SEO Audits, Google Ads`;
  doc.text(socialsText, margin, 37.5);

  let curY = 53;

  // Helper to draw section titles
  const drawSectionTitle = (title: string) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(11);
    doc.setTextColor(30, 15, 55);
    doc.text(title.toUpperCase(), margin, curY);

    doc.setDrawColor(225, 29, 72);
    doc.setLineWidth(0.7);
    doc.line(margin, curY + 2, margin + contentWidth, curY + 2);
    curY += 7;
  };

  // 1. Executive Summary
  drawSectionTitle('Professional Summary');
  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(50, 50, 60);
  const summaryText =
    'Results-driven Digital Marketer and Web Designer with a track record of delivering 20+ AI websites, 10+ WordPress installations, and in-depth SEO audits. Skilled at combining creative content creation, data-backed Google Ads campaigns, and strategic brand positioning to scale business visibility, organic traffic, and customer engagement.';
  const splitSummary = doc.splitTextToSize(summaryText, contentWidth);
  doc.text(splitSummary, margin, curY);
  curY += splitSummary.length * 4.4 + 3;

  // 2. Key Performance Metrics (Highlight cards)
  drawSectionTitle('Key Performance Metrics');
  const cardWidth = (contentWidth - 6) / 3;
  const cardHeight = 13;

  statsData.forEach((stat, i) => {
    const cardX = margin + i * (cardWidth + 3);
    doc.setFillColor(248, 245, 252);
    doc.setDrawColor(220, 205, 240);
    doc.setLineWidth(0.3);
    doc.roundedRect(cardX, curY, cardWidth, cardHeight, 1.5, 1.5, 'FD');

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(12);
    doc.setTextColor(219, 39, 119); // pink-600
    doc.text(stat.value, cardX + cardWidth / 2, curY + 5.5, { align: 'center' });

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(60, 40, 90);
    doc.text(stat.label.toUpperCase(), cardX + cardWidth / 2, curY + 10, { align: 'center' });
  });
  curY += cardHeight + 6;

  // 3. Professional Experience
  drawSectionTitle('Professional Experience');
  experienceData.forEach((exp) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(25, 20, 40);
    doc.text(exp.role, margin, curY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(109, 40, 217); // purple-700
    doc.text(exp.period, margin + contentWidth, curY, { align: 'right' });

    curY += 4.2;
    doc.setFont('helvetica', 'italic');
    doc.setFontSize(8.5);
    doc.setTextColor(80, 80, 95);
    doc.text(exp.company, margin, curY);

    curY += 4;
    if (exp.description) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.5);
      doc.setTextColor(55, 55, 65);
      const splitDesc = doc.splitTextToSize(exp.description, contentWidth);
      doc.text(splitDesc, margin, curY);
      curY += splitDesc.length * 3.8 + 1;
    }

    if (exp.highlights) {
      doc.setFont('helvetica', 'normal');
      doc.setFontSize(8.2);
      doc.setTextColor(60, 60, 70);
      exp.highlights.forEach((h) => {
        const bullet = '• ' + h;
        const splitH = doc.splitTextToSize(bullet, contentWidth - 3);
        doc.text(splitH, margin + 2, curY);
        curY += splitH.length * 3.6 + 0.8;
      });
    }
    curY += 2;
  });

  // 4. Education
  drawSectionTitle('Education & Academic Background');
  educationData.forEach((edu) => {
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(9.5);
    doc.setTextColor(25, 20, 40);
    doc.text(edu.degree, margin, curY);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8.5);
    doc.setTextColor(109, 40, 217);
    doc.text(edu.period, margin + contentWidth, curY, { align: 'right' });

    curY += 4.2;
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(8.5);
    doc.setTextColor(70, 70, 85);
    doc.text(edu.institution, margin, curY);

    if (edu.gradeOrFocus) {
      curY += 3.8;
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.setTextColor(100, 100, 115);
      const splitFocus = doc.splitTextToSize(edu.gradeOrFocus, contentWidth);
      doc.text(splitFocus, margin, curY);
      curY += splitFocus.length * 3.4;
    }
    curY += 2.5;
  });

  // 5. Core Skills & Competencies
  drawSectionTitle('Core Competencies & Tools');
  const skillsList = [
    'WordPress & WooCommerce Development',
    'AI Website Generation & Prototyping',
    'Technical & On-Page SEO Audits',
    'Google Ads (Search, Display, Performance Max)',
    'Social Media Marketing & Video Content',
    'Google Analytics 4 (GA4) & Tag Manager',
    'Content Strategy & Analytical Copywriting',
    'Conversion Rate Optimization (CRO)'
  ];

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.3);
  doc.setTextColor(50, 50, 60);

  // Two column skills
  const colW = contentWidth / 2;
  for (let i = 0; i < skillsList.length; i += 2) {
    doc.text('✔  ' + skillsList[i], margin, curY);
    if (i + 1 < skillsList.length) {
      doc.text('✔  ' + skillsList[i + 1], margin + colW, curY);
    }
    curY += 4.2;
  }

  // Footer bar
  doc.setFillColor(248, 245, 252);
  doc.rect(0, pageHeight - 10, pageWidth, 10, 'F');
  doc.setDrawColor(220, 210, 235);
  doc.setLineWidth(0.3);
  doc.line(0, pageHeight - 10, pageWidth, pageHeight - 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(7.5);
  doc.setTextColor(120, 110, 140);
  doc.text(
    `Official Portfolio CV of ${personalInfo.fullName} • Generated directly from portfolio • ${personalInfo.email}`,
    pageWidth / 2,
    pageHeight - 4,
    { align: 'center' }
  );

  return doc;
}

export function downloadPdfCv(fileName: string = 'Khushi_Ved_Prakash_CV.pdf'): void {
  try {
    // 1. Direct download of the authentic PDF exported from user's Google Doc
    const link = document.createElement('a');
    link.href = personalInfo.cvLocalPdfUrl || `/${fileName}`;
    link.download = fileName;
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  } catch (err) {
    console.warn('Direct static download encountered error, attempting Google Docs PDF export direct download:', err);
    try {
      // 2. Fallback to direct Google Docs export PDF url
      window.location.href = personalInfo.cvDirectPdfUrl;
    } catch {
      // 3. Fallback to client-side vector generator
      const doc = createCvPdfDocument();
      doc.save(fileName);
    }
  }
}

export function openCvGoogleDoc(): void {
  window.open(personalInfo.cvGoogleDocUrl, '_blank', 'noopener,noreferrer');
}
