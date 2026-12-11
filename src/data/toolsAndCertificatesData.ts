import { allImages } from './imageAssets';

export interface ToolItem {
  id: string;
  name: string;
  category: string;
  borderGradient: string;
  bgGradient: string;
  textColor: string;
  description: string;
  imageUrl: string;
  iconType?:
    | 'search-console'
    | 'trends'
    | 'netlify'
    | 'ga4'
    | 'keyword-planner'
    | 'canva'
    | 'vidiq'
    | 'moz'
    | 'ahrefs'
    | 'pagespeed'
    | 'semrush'
    | 'screamingfrog'
    | 'claude';
}

export interface CertificateItem {
  id: string;
  title: string;
  badgeType: 'aeo' | 'social' | 'digital';
  badgeColor: string;
  badgeImageUrl: string;
  logoImageUrl: string;
  signatureImageUrl: string;
  certificateImageUrl?: string;
  issuer: string;
  recipient: string;
  description: string;
  validity: string;
  code: string;
  ceoName: string;
}

export const toolsData: ToolItem[] = [
  {
    id: 'google-search-console',
    name: 'Google Search Console',
    category: 'SEO Performance & Indexing',
    borderGradient: 'from-blue-500 via-red-500 to-yellow-500',
    bgGradient: 'bg-white',
    textColor: 'text-neutral-800',
    description: 'Track indexing status, search queries, impressions & fix crawl issues',
    imageUrl: allImages.tools.googleSearchConsole,
    iconType: 'search-console',
  },
  {
    id: 'google-trends',
    name: 'Google Trends',
    category: 'Search Intent & Forecasting',
    borderGradient: 'from-blue-600 to-red-500',
    bgGradient: 'bg-white',
    textColor: 'text-neutral-800',
    description: 'Discover trending search volumes, seasonal patterns & topic interest',
    imageUrl: allImages.tools.googleTrends,
    iconType: 'trends',
  },
  {
    id: 'netlify',
    name: 'Netlify',
    category: 'Cloud Hosting & CI/CD',
    borderGradient: 'from-teal-400 to-cyan-500',
    bgGradient: 'bg-[#0e1e25]',
    textColor: 'text-white',
    description: 'Ultra-fast edge hosting, instant global deployments & serverless functions',
    imageUrl: allImages.tools.netlify,
    iconType: 'netlify',
  },
  {
    id: 'claude',
    name: 'Claude AI',
    category: 'AI Content, SEO & AEO Workflows',
    borderGradient: 'from-orange-400 via-amber-500 to-rose-500',
    bgGradient: 'bg-[#1f1512]',
    textColor: 'text-white',
    description: 'AI-powered SEO strategy, Answer Engine Optimization (AEO), technical audit analysis & high-converting copywriting',
    imageUrl: allImages.tools.claude,
    iconType: 'claude',
  },
  {
    id: 'google-keyword-planner',
    name: 'Google Keyword Planner',
    category: 'PPC & SEM Keyword Research',
    borderGradient: 'from-blue-500 via-green-500 to-yellow-500',
    bgGradient: 'bg-white',
    textColor: 'text-neutral-800',
    description: 'High-intent search volume discovery, cost-per-click forecasts & competition data',
    imageUrl: allImages.tools.googleKeywordPlanner,
    iconType: 'keyword-planner',
  },
  {
    id: 'canva-ai',
    name: 'Canva AI',
    category: 'Visual Design & Generative Media',
    borderGradient: 'from-cyan-400 via-blue-500 to-fuchsia-500',
    bgGradient: 'bg-gradient-to-br from-cyan-600 via-blue-600 to-purple-700',
    textColor: 'text-white',
    description: 'AI-assisted brand graphics, social media creatives & marketing visuals',
    imageUrl: allImages.tools.canva,
    iconType: 'canva',
  },
  {
    id: 'vidiq',
    name: 'vidIQ',
    category: 'YouTube SEO & Channel Growth',
    borderGradient: 'from-blue-600 to-cyan-400',
    bgGradient: 'bg-[#07132b]',
    textColor: 'text-white',
    description: 'Video keyword scoring, competitor view tracking & YouTube tag optimization',
    imageUrl: allImages.tools.vidiq,
    iconType: 'vidiq',
  },
  {
    id: 'moz',
    name: 'MOZ',
    category: 'Domain Authority & Link Building',
    borderGradient: 'from-blue-500 to-indigo-600',
    bgGradient: 'bg-[#0d223a]',
    textColor: 'text-white',
    description: 'Domain Authority (DA) tracking, page authority & spam score auditing',
    imageUrl: allImages.tools.moz,
    iconType: 'moz',
  },
  {
    id: 'ahrefs',
    name: 'ahrefs',
    category: 'Backlinks & Competitive Intelligence',
    borderGradient: 'from-blue-600 via-orange-500 to-yellow-400',
    bgGradient: 'bg-[#03152d]',
    textColor: 'text-white',
    description: 'Comprehensive backlink explorer, content gaps & organic keyword rankings',
    imageUrl: allImages.tools.ahrefs,
    iconType: 'ahrefs',
  },
  {
    id: 'pagespeed-insights',
    name: 'Google PageSpeed Insights',
    category: 'Core Web Vitals & Speed',
    borderGradient: 'from-blue-500 via-yellow-400 to-green-500',
    bgGradient: 'bg-white',
    textColor: 'text-neutral-800',
    description: 'Measure LCP, FID, CLS scores & optimize real-user page loading speeds',
    imageUrl: allImages.tools.pagespeedInsights,
    iconType: 'pagespeed',
  },
  {
    id: 'semrush',
    name: 'SEMRUSH',
    category: 'All-in-One Digital Marketing Suite',
    borderGradient: 'from-orange-500 to-rose-600',
    bgGradient: 'bg-[#0f172a]',
    textColor: 'text-white',
    description: 'Technical site audits, competitor ad intelligence & search visibility',
    imageUrl: allImages.tools.semrush,
    iconType: 'semrush',
  },
  {
    id: 'screaming-frog',
    name: 'Screaming Frog',
    category: 'Technical SEO Spider & Crawler',
    borderGradient: 'from-emerald-400 to-green-600',
    bgGradient: 'bg-[#0b1b0e]',
    textColor: 'text-white',
    description: 'Deep website crawling, broken link identification & redirect audits',
    imageUrl: allImages.tools.screamingFrog,
    iconType: 'screamingfrog',
  },
];

export const certificatesData: CertificateItem[] = [
  {
    id: 'aeo-fundamentals',
    title: 'AEO Fundamentals',
    badgeType: 'aeo',
    badgeColor: '#f97316',
    badgeImageUrl: allImages.certificates.aeoBadge,
    logoImageUrl: allImages.certificates.hubspotLogo,
    signatureImageUrl: allImages.certificates.hubspotSignature,
    certificateImageUrl: allImages.certificates.aeoCertificate,
    issuer: 'HubSpot Academy',
    recipient: 'Khushi Ved',
    description:
      'The bearer of this certificate is skilled in answer engine optimization, confirming the ability to build search strategies which drive visibility across traditional and AI-powered answer engines. They can evaluate how answer engines discover and surface content, measure brand visibility, and structure content to earn AI citations.',
    validity: 'Aug 26 2026 - Sep 24 2028',
    code: 'dac12344eeb04cfea283dc086904e703',
    ceoName: 'Yamini Rangan',
  },
  {
    id: 'social-media-certified',
    title: 'Social Media Certified',
    badgeType: 'social',
    badgeColor: '#fb923c',
    badgeImageUrl: allImages.certificates.socialBadge,
    logoImageUrl: allImages.certificates.hubspotLogo,
    signatureImageUrl: allImages.certificates.hubspotSignature,
    certificateImageUrl: allImages.certificates.socialCertificate,
    issuer: 'HubSpot Academy',
    recipient: 'Khushi Ved',
    description:
      'The bearer of this certificate is hereby deemed fully capable and skilled in applying inbound social media strategy. They have been tested on best practices and are ready to take an inbound approach to social media including: social monitoring, content strategy, social engagement, creating social media policies, and demonstrating social ROI to stakeholders.',
    validity: 'Sep 7 2026 - Oct 6 2028',
    code: '85b0a22ed5e049c979c7eb959beebd7',
    ceoName: 'Yamini Rangan',
  },
  {
    id: 'digital-marketing-certified',
    title: 'Digital Marketing Certified',
    badgeType: 'digital',
    badgeColor: '#ea580c',
    badgeImageUrl: allImages.certificates.digitalBadge,
    logoImageUrl: allImages.certificates.hubspotLogo,
    signatureImageUrl: allImages.certificates.hubspotSignature,
    certificateImageUrl: allImages.certificates.digitalCertificate,
    issuer: 'HubSpot Academy',
    recipient: 'Khushi Ved',
    description:
      'The bearer of this certificate is hereby deemed knowledgeable and skilled in applying digital marketing practices with an inbound mindset. They have been tested on the content and best practices and have an understanding of creating search engine-friendly content, optimizing a website, creating a social media strategy, using video to engage their audience, amplifying their messaging with advertising, and measuring the results of their efforts.',
    validity: 'Apr 16 2026 - May 16 2027',
    code: 'e464fe4c57649b6ad1706b3cee993db',
    ceoName: 'Yamini Rangan',
  },
];
