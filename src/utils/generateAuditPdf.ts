import { jsPDF } from 'jspdf';
import { ExcelSheetData } from '../types';

async function loadImageAsDataUrl(url: string): Promise<{ dataUrl: string; width: number; height: number } | null> {
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => {
      img.onload = () => resolve();
      img.onerror = () => reject(new Error('Failed to load image'));
      img.src = url;
    });

    const canvas = document.createElement('canvas');
    canvas.width = img.naturalWidth || img.width;
    canvas.height = img.naturalHeight || img.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0);
    return {
      dataUrl: canvas.toDataURL('image/jpeg', 0.92),
      width: canvas.width,
      height: canvas.height,
    };
  } catch {
    return null;
  }
}

export async function createAuditPdfDocument(
  projectTitle: string = 'Any2Digital | High-Converting Digital Marketing Agency in India',
  websiteUrl: string = 'https://any2digital.com/',
  excelData?: ExcelSheetData,
  performanceImageUrl?: string
): Promise<jsPDF> {
  const doc = new jsPDF({
    orientation: 'portrait',
    unit: 'mm',
    format: 'a4',
  });

  const pageWidth = 210;
  const pageHeight = 297;
  const margin = 14;
  const contentWidth = pageWidth - margin * 2;

  // Header Banner
  doc.setFillColor(16, 8, 36); // #100824 Deep purple
  doc.rect(0, 0, pageWidth, 42, 'F');

  // Decorative Accent
  doc.setFillColor(225, 29, 72); // Pink accent
  doc.rect(0, 41, pageWidth, 1.5, 'F');

  // Header Title
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(15);
  doc.setTextColor(255, 255, 255);
  doc.text('SEO AUDIT & SEARCH PERFORMANCE REPORT', margin, 15);

  // Target Site
  doc.setFontSize(10);
  doc.setTextColor(244, 114, 182);
  doc.text(`Target: ${projectTitle}`, margin, 22);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(216, 180, 254);
  doc.text(`Website URL: ${websiteUrl}   |   Search Console Range: 3 Months`, margin, 29);

  doc.setFontSize(8.5);
  doc.setTextColor(200, 200, 220);
  doc.text(`Prepared by: Khushi Vedprakash (Digital Marketer & Web Specialist)   |   Date: 2025-2026`, margin, 36);

  let curY = 50;

  // Executive Summary Card
  doc.setFillColor(248, 250, 252);
  doc.setDrawColor(226, 232, 240);
  doc.roundedRect(margin, curY, contentWidth, 24, 2, 2, 'FD');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(30, 41, 59);
  doc.text('EXECUTIVE AUDIT & PERFORMANCE SUMMARY', margin + 4, curY + 6);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(71, 85, 105);
  doc.text(
    `Comprehensive technical, on-page, keyword architecture, and Google Search Console performance audit.\nKey Metrics: 197 Total Clicks | 1.14K Impressions | 17.3% Average CTR | 7.5 Avg Position | 22 Areas Audited.`,
    margin + 4,
    curY + 12
  );

  curY += 30;

  // Draw Section Title helper
  const drawSectionTitle = (title: string) => {
    if (curY > pageHeight - 30) {
      doc.addPage();
      curY = 20;
    }
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(10.5);
    doc.setTextColor(16, 8, 36);
    doc.text(title.toUpperCase(), margin, curY);

    doc.setDrawColor(225, 29, 72);
    doc.setLineWidth(0.6);
    doc.line(margin, curY + 2, margin + contentWidth, curY + 2);
    curY += 7;
  };

  // Embed Google Search Console Performance Screenshot if provided
  if (performanceImageUrl) {
    const loadedImg = await loadImageAsDataUrl(performanceImageUrl);
    if (loadedImg) {
      drawSectionTitle('Google Search Console Performance (3 Months)');
      const aspect = loadedImg.height / loadedImg.width;
      const imgWidth = contentWidth;
      const imgHeight = Math.min(imgWidth * aspect, 115);

      doc.setDrawColor(203, 213, 225);
      doc.setLineWidth(0.4);
      doc.rect(margin, curY, imgWidth, imgHeight);
      doc.addImage(loadedImg.dataUrl, 'JPEG', margin, curY, imgWidth, imgHeight);
      curY += imgHeight + 8;
    }
  }

  drawSectionTitle('Key Audit Findings & Recommendations');

  // Table Columns
  const colAreaX = margin;
  const colAreaW = 38;
  const colFindingX = colAreaX + colAreaW + 2;
  const colFindingW = 76;
  const colPriorityX = colFindingX + colFindingW + 2;
  const colPriorityW = 20;
  const colActionX = colPriorityX + colPriorityW + 2;
  const colActionW = 44;

  // Table Header
  doc.setFillColor(16, 124, 65); // Excel green
  doc.rect(margin, curY, contentWidth, 6.5, 'F');

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(7.5);
  doc.setTextColor(255, 255, 255);
  doc.text('AUDIT AREA', colAreaX + 2, curY + 4.5);
  doc.text('FINDING / OBSERVATION', colFindingX + 2, curY + 4.5);
  doc.text('PRIORITY', colPriorityX + 2, curY + 4.5);
  doc.text('RECOMMENDED ACTION', colActionX + 2, curY + 4.5);

  curY += 7.5;

  const rows = (excelData?.rows && excelData.rows.length > 0)
    ? excelData.rows
    : [
        ["Site Positioning", "Clear digital marketing agency positioning with 9+ service offerings.", "Low", "Keep homepage focused on Digital Marketing Agency in India."],
        ["Service Architecture", "Nine major service areas are clearly exposed.", "Low", "Maintain hierarchy and build sub-service hubs."],
        ["Homepage SEO", "Homepage targets many topics simultaneously.", "High", "Anchor single core commercial term for homepage."],
        ["SEO Service Page", "SEO page has strong service information and process references.", "Medium", "Build supporting SEO subpages and resource hub."],
        ["Repeated Testimonials", "Testimonials appear repeatedly across different pages.", "High", "Curate unique case-studies per service vertical."],
        ["Case Studies", "Results exist on site but are not fully developed into case studies.", "High", "Create detailed client case studies with ROI metrics."],
        ["E-E-A-T & Trust", "Team claims present; needs stronger author bios and certifications.", "High", "Add team credentials, certifications and author profiles."],
        ["Local SEO & GBP", "City mentions present; GBP terminology should be standardized.", "Medium", "Focus on top metros and optimize Google Business Profile."],
        ["Keyword Architecture", "Commercial service intent is clear; mapping needs formalization.", "High", "Formalize URL-to-keyword mapping table."],
        ["Technical SEO", "Robots.txt, XML sitemap, canonicals, 404s need direct verification.", "Critical", "Run deep crawler verification via Search Console."],
        ["Core Web Vitals", "Mobile-first positioning requires real-user speed verification.", "High", "Verify LCP, CLS, INP across all mobile templates."],
      ];

  rows.forEach((row, idx) => {
    const area = String(row[0] || '');
    const finding = String(row[1] || '');
    const priority = String(row[2] || 'Medium');
    const action = String(row[3] || '');

    const findingLines = doc.splitTextToSize(finding, colFindingW - 2);
    const actionLines = doc.splitTextToSize(action, colActionW - 2);
    const rowLinesCount = Math.max(findingLines.length, actionLines.length, 1);
    const rowH = Math.max(rowLinesCount * 3.6 + 3, 7.5);

    if (curY + rowH > pageHeight - 16) {
      doc.addPage();
      curY = 20;

      doc.setFillColor(16, 124, 65);
      doc.rect(margin, curY, contentWidth, 6.5, 'F');
      doc.setFont('helvetica', 'bold');
      doc.setFontSize(7.5);
      doc.setTextColor(255, 255, 255);
      doc.text('AUDIT AREA', colAreaX + 2, curY + 4.5);
      doc.text('FINDING / OBSERVATION', colFindingX + 2, curY + 4.5);
      doc.text('PRIORITY', colPriorityX + 2, curY + 4.5);
      doc.text('RECOMMENDED ACTION', colActionX + 2, curY + 4.5);
      curY += 7.5;
    }

    if (idx % 2 === 0) {
      doc.setFillColor(248, 250, 252);
      doc.rect(margin, curY, contentWidth, rowH, 'F');
    }

    doc.setDrawColor(226, 232, 240);
    doc.setLineWidth(0.2);
    doc.line(margin, curY + rowH, margin + contentWidth, curY + rowH);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7.5);
    doc.setTextColor(30, 41, 59);
    doc.text(area, colAreaX + 2, curY + 4, { maxWidth: colAreaW - 4 });

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(51, 65, 85);
    doc.text(findingLines, colFindingX + 2, curY + 4);

    doc.setFont('helvetica', 'bold');
    doc.setFontSize(7);
    if (priority.toLowerCase().includes('crit') || priority.toLowerCase().includes('high')) {
      doc.setTextColor(190, 18, 60);
    } else if (priority.toLowerCase().includes('med')) {
      doc.setTextColor(217, 119, 6);
    } else {
      doc.setTextColor(16, 124, 65);
    }
    doc.text(priority, colPriorityX + 2, curY + 4);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.2);
    doc.setTextColor(30, 41, 59);
    doc.text(actionLines, colActionX + 2, curY + 4);

    curY += rowH;
  });

  // Footer on all pages
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setDrawColor(203, 213, 225);
    doc.setLineWidth(0.4);
    doc.line(margin, pageHeight - 12, margin + contentWidth, pageHeight - 12);

    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(`SEO Audit & GSC Performance  •  URL: ${websiteUrl}`, margin, pageHeight - 7);
    doc.text(`Page ${i} of ${totalPages}`, margin + contentWidth - 16, pageHeight - 7);
  }

  return doc;
}

export async function downloadAuditPdf(
  projectTitle: string = 'Any2Digital | High-Converting Digital Marketing Agency in India',
  websiteUrl: string = 'https://any2digital.com/',
  excelData?: ExcelSheetData,
  performanceImageUrl: string = '/assets/aistudio/see_a627004b.jpeg'
): Promise<void> {
  const doc = await createAuditPdfDocument(projectTitle, websiteUrl, excelData, performanceImageUrl);
  const cleanTitle = (projectTitle.split('|')[0] || 'Any2Digital').trim().replace(/[^a-zA-Z0-9_-]/g, '_');
  doc.save(`${cleanTitle}_SEO_Audit_GSC_Report.pdf`);
}
