import heroPortrait from '../assets/images/khushi_hero_portrait_1789573424396.jpg';
import aboutPortrait from '../assets/images/khushi_about_portrait_1789573443709.jpg';
import wordpressBadge from '../assets/images/service_wordpress_1789573459153.jpg';
import socialMediaBadge from '../assets/images/service_social_media_1789573502786.jpg';
import aiWebsiteBadge from '../assets/images/service_ai_website_1789573517620.jpg';
import seoBadge from '../assets/images/service_seo_badge_1789742885954.jpg';
import contentBadge from '../assets/images/service_content_badge_1789742904669.jpg';
import marketingBadge from '../assets/images/service_marketing_badge_1789742920892.jpg';

import aiHumanizerImg from '../assets/images/pilot_ai_humanizer_exact_1789575723344.jpg';
import typingMasterImg from '../assets/images/typepro_typing_exact_1789575735893.jpg';
import coachingInstituteImg from '../assets/images/adhar_computer_exact_1789575749221.jpg';
import seoAuditImg from '../assets/images/seo_audit_dashboard_1789574177577.jpg';
import ytCreatorChannelImg from '../assets/images/yt_creator_channel_1790432621486.jpg';
import instaVlogProfileImg from '../assets/images/insta_vlog_profile_1790432666745.jpg';
import instaCreatorProfileImg from '../assets/images/insta_creator_page_1790432643978.jpg';

import { ServiceItem, EducationItem, ExperienceItem, StatItem, ProjectItem } from '../types';

export const portfolioImages = {
  hero: heroPortrait,
  about: aboutPortrait,
  avatar: heroPortrait,
  badges: {
    wordpress: wordpressBadge,
    socialMedia: socialMediaBadge,
    aiWebsite: aiWebsiteBadge,
    seo: seoBadge,
    contentCreation: contentBadge,
    googleAds: marketingBadge,
  },
  recentWork: {
    aiHumanizer: aiHumanizerImg,
    typingMaster: typingMasterImg,
    coachingInstitute: coachingInstituteImg,
    seoAudit: seoAuditImg,
    youtubeChannel: ytCreatorChannelImg,
    instagramProfile1: instaVlogProfileImg,
    instagramProfile2: instaCreatorProfileImg,
  }
};

export const personalInfo = {
  name: "Khushi",
  fullName: "Khushi Ved Prakash",
  role: "DIGITAL MARKETER",
  heroSubtitle: "I am khushi",
  tagline: "I help businesses grow online through SEO, social media marketing, content creation, and digital marketing strategies that increase visibility, engagement, and reach.",
  aboutHeading: "Creating Digital Experiences With Creativity And Purpose",
  aboutText: "I create modern websites and digital marketing solutions that help businesses build a strong online presence, connect with their audience, and grow with confidence.",
  email: "khushivedprakash@gmail.com",
  phone: "+91 98712 34567",
  location: "New Delhi, India",
  educationInstitution: "Lady Shri Ram College DU",
  socials: {
    facebook: "https://www.facebook.com/share/19b7CjHnXd/",
    youtube: "https://youtube.com/@khushivedprakash?si=-exB41xsucEibh8z",
    instagram: "https://www.instagram.com/khushivedprakash?stkn=MTh5N3h6c2JicTA5eQ==",
    linkedin: "https://www.linkedin.com/in/khushi-ved-ab61b830b?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  },
  cvGoogleDocUrl: "https://docs.google.com/document/d/1JUwz-UczbMmrRTsu_tjSrRgRMtIwUBBf/edit?usp=drivesdk&ouid=111398723125406620289&rtpof=true&sd=true",
  cvDirectPdfUrl: "https://docs.google.com/document/d/1JUwz-UczbMmrRTsu_tjSrRgRMtIwUBBf/export?format=pdf",
  cvLocalPdfUrl: "/Khushi_Ved_Prakash_CV.pdf",
};

export const statsData: StatItem[] = [
  {
    value: "20+",
    numericVal: 20,
    label: "AI websites",
    iconName: "Sparkles",
  },
  {
    value: "10+",
    numericVal: 10,
    label: "wordpress websites",
    iconName: "Globe",
  },
  {
    value: "5+",
    numericVal: 5,
    label: "SEO Audits",
    iconName: "Search",
  },
];

export const servicesData: ServiceItem[] = [
  {
    id: "wordpress",
    title: "WordPress Website Design",
    badgeType: "image",
    badgeUrl: wordpressBadge,
    badgeLabel: "WORDPRESS WEBSITE DEVELOPMENT",
    badgeCategory: "Build • Grow • Succeed",
    accentColor: "from-blue-500 to-indigo-600",
    description: "create modern, responsive, and user-friendly websites that attract visitors, strengthen your brand, and help your business grow online.",
    details: {
      features: [
        "Custom responsive Elementor & Gutenberg layouts",
        "E-commerce WooCommerce setup with secure checkout",
        "Speed optimization & 95+ Google PageSpeed score",
        "SEO-friendly site architecture & schema markup"
      ],
      timeline: "3 to 7 business days",
      deliverables: ["Full WordPress Site", "Admin CMS Training", "30 Days Post-launch Support"]
    }
  },
  {
    id: "social-media",
    title: "Social Media Marketing",
    badgeType: "image",
    badgeUrl: socialMediaBadge,
    badgeLabel: "SOCIAL MEDIA MARKETING",
    badgeCategory: "Engage • Reach • Grow",
    accentColor: "from-pink-500 to-purple-600",
    description: "Engaging social media strategies that increase your reach, build your audience, and boost brand engagement.",
    details: {
      features: [
        "Platform growth strategy (Instagram, YouTube, TikTok, LinkedIn)",
        "Viral reels & short-form video content direction",
        "Audience persona targeting & hashtag optimization",
        "Monthly analytical reporting & performance KPI tracking"
      ],
      timeline: "Ongoing Monthly Retainer",
      deliverables: ["Monthly Content Calendar", "15-30 Custom Visual Posts/Reels", "Weekly Engagement Audits"]
    }
  },
  {
    id: "ai-website",
    title: "AI Website Generation",
    badgeType: "image",
    badgeUrl: aiWebsiteBadge,
    badgeLabel: "AI WEBSITE GENERATION",
    badgeCategory: "Fast • Smart • Modern",
    accentColor: "from-cyan-500 to-blue-600",
    description: "Fast and modern AI-powered websites created to turn your ideas into a professional online presence",
    details: {
      features: [
        "Rapid prototyping and intelligent AI copy generation",
        "Mobile-first ultra high-performance code output",
        "Interactive micro-animations and intuitive user UX",
        "Built-in conversion funnels & lead capture integrations"
      ],
      timeline: "24 to 48 hours",
      deliverables: ["Live Deployed Web App", "Custom Domain Hookup", "Responsive Across All Screen Sizes"]
    }
  },
  {
    id: "seo",
    title: "SEO",
    badgeType: "svg",
    badgeUrl: portfolioImages.badges.seo,
    badgeLabel: "SEO AUDIT & RANKING",
    badgeCategory: "Rank • Optimize • Traffic",
    accentColor: "from-amber-500 to-orange-600",
    description: "Smart SEO strategies that improve your Google rankings, increase organic traffic, and help customers find your business.",
    details: {
      features: [
        "In-depth technical SEO site audit & crawl error fixing",
        "Keyword research & high-intent search competitive analysis",
        "On-page optimization (Meta tags, H1-H6, internal linking, alt tags)",
        "Local SEO & Google Business Profile optimization"
      ],
      timeline: "2 to 4 weeks implementation",
      deliverables: ["Comprehensive 20+ Page SEO Audit Report", "Target Keyword Map", "Schema Markup Implementation"]
    }
  },
  {
    id: "content-creation",
    title: "Content Creation",
    badgeType: "svg",
    badgeUrl: portfolioImages.badges.contentCreation,
    badgeLabel: "CONTENT CREATION",
    badgeCategory: "Story • Video • Impact",
    accentColor: "from-purple-500 to-fuchsia-600",
    description: "Creative and engaging content that captures attention, strengthens your brand, and keeps your audience connected.",
    details: {
      features: [
        "Engaging copywriting for landing pages, ad copies & blogs",
        "Creative graphic design & visual assets creation",
        "Short-form video scripts & visual storytelling",
        "Brand voice development & aesthetic guideline consistency"
      ],
      timeline: "Weekly / bi-weekly turnarounds",
      deliverables: ["Ready-to-publish Creative Assets", "SEO-optimized Articles", "Social Graphics Pack"]
    }
  },
  {
    id: "google-ads",
    title: "Google Ads",
    badgeType: "svg",
    badgeUrl: portfolioImages.badges.googleAds,
    badgeLabel: "GOOGLE ADS CAMPAIGNS",
    badgeCategory: "Leads • Sales • ROI",
    accentColor: "from-emerald-500 to-teal-600",
    description: "Targeted Google Ads campaigns designed to reach the right audience, generate leads, and maximize your business growth.",
    details: {
      features: [
        "Search, Performance Max & Display campaign architecture",
        "Negative keyword filtering & budget wastage elimination",
        "Conversion tracking setup (GA4 & Google Tag Manager)",
        "A/B split testing of ad copy, extensions & landing page match"
      ],
      timeline: "3-5 days setup + ongoing optimization",
      deliverables: ["Full Google Ads Setup", "Conversion Tracking Verification", "Bi-weekly ROI Reports"]
    }
  }
];

export const educationData: EducationItem[] = [
  {
    period: "2024 - 2027",
    degree: "Bachelor of Arts (Honours) in English",
    institution: "Lady Shri Ram College DU",
    gradeOrFocus: "Premier institute of University of Delhi, focusing on analytical literature, critical writing & communications."
  },
  {
    period: "2024",
    degree: "Senior Secondary (Class 12th)",
    institution: "Raghumal Arya Girls Senior Secondary School",
    gradeOrFocus: "High academic merit with distinction in languages and humanities."
  },
  {
    period: "2020",
    degree: "Secondary (Class 10th)",
    institution: "Raghumal Arya Girls Senior Secondary School",
    gradeOrFocus: "Foundational excellence in academics and extracurricular communications."
  }
];

export const experienceData: ExperienceItem[] = [
  {
    period: "2026 - 2027",
    role: "Project Head",
    company: "Shanti Sahayog NGO",
    description: "Leading strategic outreach, community project initiatives, digital campaigns, and youth engagement programs.",
    highlights: [
      "Orchestrated cross-functional volunteer initiatives impacting 500+ community members",
      "Spearheaded digital advocacy and social media visibility for non-profit drives"
    ]
  },
  {
    period: "from 2024",
    role: "Content Creation",
    company: "Freelancing",
    description: "Creating high-converting visual media, blog articles, social copy, and video scripts for emerging startups and D2C brands.",
    highlights: [
      "Collaborated with 15+ clients across e-commerce, lifestyle, and education sectors",
      "Generated over 500,000+ organic impressions across Instagram and LinkedIn channels"
    ]
  },
  {
    period: "2025",
    role: "Sales",
    company: "Tungesta PVT LTD",
    description: "Client relations, B2B sales development, customer acquisition, and digital product positioning.",
    highlights: [
      "Managed client relationship pipelines and lead qualification",
      "Achieved consistent monthly target quotas through consultative solution selling"
    ]
  }
];

export const portfolioProjects: ProjectItem[] = [
  // --- WEBSITES (Screenshot 1) ---
  {
    id: "ai-humanizer",
    title: "AI Humanizer Website",
    category: "Websites",
    description: "AI-powered tool that makes AI-generated text sound more natural, human-like, and engaging.",
    image: portfolioImages.recentWork.aiHumanizer,
    tags: ["Pilot AI", "AI Detector", "AI Humanizer", "React & Tailwind", "Next.js"],
    link: "https://aihumanizerfree.netlify.app"
  },
  {
    id: "typing-master",
    title: "Typing Master Website",
    category: "Websites",
    description: "An interactive platform that helps users improve typing speed, accuracy, and keyboard skills",
    image: portfolioImages.recentWork.typingMaster,
    tags: ["TypePro", "Interactive Practice", "Speed Tests", "Certification", "EdTech"],
    link: "https://computercoachingweb.netlify.app"
  },
  {
    id: "computer-coaching",
    title: "Computer Coaching Website",
    category: "Websites",
    description: "A website for computer coaching",
    image: portfolioImages.recentWork.coachingInstitute,
    tags: ["Adhar Computer Institute", "Course Catalog", "Online Admissions", "Full Responsive"],
    link: "https://adhar-computer-institute.ai.studio"
  },

  // --- SEO AUDITS (Screenshot 2) ---
  {
    id: "seo-audit-1",
    title: "Technical SEO Site Audit",
    category: "SEO Audits",
    description: "Complete technical and on-page SEO overhaul solving 150+ crawl bottlenecks, indexing issues, and schema gaps.",
    image: portfolioImages.recentWork.seoAudit,
    tags: ["Technical Audit", "Core Web Vitals", "Crawl Error Resolution", "Schema Markup"],
    metrics: "PageSpeed 96 • +210% Organic Traffic Growth"
  },
  {
    id: "seo-audit-2",
    title: "Keyword Growth & Competitor Audit",
    category: "SEO Audits",
    description: "Strategic content gap analysis, high-intent keyword mapping, and backlink profile optimization.",
    image: portfolioImages.recentWork.seoAudit,
    tags: ["Ahrefs", "Google Search Console", "SERP Top 3", "Content Gap"],
    metrics: "Rank #1 for 18 High-Intent Commercial Keywords"
  },
  {
    id: "seo-audit-3",
    title: "Local Business & Google Map Pack Audit",
    category: "SEO Audits",
    description: "Google Business Profile optimization, local citations cleanup, and review acquisition funnel.",
    image: portfolioImages.recentWork.seoAudit,
    tags: ["Local SEO", "Google Map Pack", "Local Citations", "NAP Consistency"],
    metrics: "+340% Local Calls • #1 Local Pack Position"
  },

  // --- SOCIAL MEDIA PAGES (Screenshot 3) ---
  {
    id: "social-youtube",
    title: "YouTube Creator Channel (@khushivedprakash)",
    category: "Socia Media Pages",
    description: "Official YouTube creator channel of Khushi Ved Prakash (@khushivedprakash) with 1.45K subscribers, family vlog banner, daily life reels, and featured video for Lady Shri Ram College DU Fest Tarang.",
    image: portfolioImages.recentWork.youtubeChannel,
    tags: ["@khushivedprakash", "1.45K Subscribers", "Daily Life in Reel", "LSR Tarang Fest"],
    metrics: "1.45K Subscribers • Daily Life in Reels",
    link: "https://youtube.com/@khushivedprakash?si=-exB41xsucEibh8z"
  },
  {
    id: "social-instagram-1",
    title: "Instagram Creator Profile (@khushivedprakash_youtuber)",
    category: "Socia Media Pages",
    description: "Digital creator and Delhi youtuber profile with 306 posts, 2,353 followers, and a professional dashboard recording 197.4K views in the last 30 days.",
    image: portfolioImages.recentWork.instagramProfile1,
    tags: ["@khushivedprakash_youtuber", "2,353 Followers", "197.4K 30-Day Views", "Delhi Youtuber"],
    metrics: "197.4K Views in Last 30 Days • 2,353 Followers • 306 Posts",
    link: "https://www.instagram.com/khushivedprakash?stkn=MTh5N3h6c2JicTA5eQ=="
  },
  {
    id: "social-instagram-2",
    title: "Instagram Content Creator Profile (@khushivedprakash)",
    category: "Socia Media Pages",
    description: "Content and reel creator profile representing Lady Shri Ram College (LSR'27 • Delhi) with 452 posts, 584 followers, and 59.8K 30-day views.",
    image: portfolioImages.recentWork.instagramProfile2,
    tags: ["@khushivedprakash", "Reel Creator", "LSR'27 • Delhi", "59.8K 30-Day Views"],
    metrics: "59.8K Views in Last 30 Days • 452 Posts • LSR'27",
    link: "https://www.instagram.com/khushivedprakash?stkn=MTh5N3h6c2JicTA5eQ=="
  }
];
