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
import any2DigitalWebsiteImg from '../assets/images/regenerated_image_1796978755036.png';
import brandnexDentistsLandingImg from '../assets/images/regenerated_image_1796983927931.png';
import brandnexFacebookImg from '../assets/images/regenerated_image_1796981662415.jpg';
import shantiSahyogAuditImg from '../assets/images/regenerated_image_1796982569598.png';

import { ServiceItem, EducationItem, ExperienceItem, StatItem, ProjectItem, ExcelSheetData } from '../types';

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
    any2DigitalWebsite: any2DigitalWebsiteImg,
    brandnexDentistsLanding: brandnexDentistsLandingImg,
    youtubeChannel: ytCreatorChannelImg,
    instagramProfile1: instaVlogProfileImg,
    instagramProfile2: instaCreatorProfileImg,
    brandnexFacebook: brandnexFacebookImg,
    shantiSahyogAudit: shantiSahyogAuditImg,
  }
};

export const personalInfo = {
  name: "Khushi",
  fullName: "Khushi Ved Prakash",
  role: "DIGITAL MARKETER",
  heroSubtitle: "I am khushi",
  tagline: "I help businesses grow online through SEO, social media marketing, content creation, and digital marketing strategies that increase visibility, engagement, and reach.",
  aboutHeading: "Turning Digital Strategies Into Meaningful Growth",
  aboutText: "I am a results-driven Digital Marketing Professional with a passion for building strong online brands and driving digital growth. My expertise includes Search Engine Optimization (SEO), Social Media Marketing, Content Marketing, Keyword Research, AI-Powered Marketing, and Search Visibility Optimization.",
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
    label: "AI Websites",
    iconName: "Sparkles",
  },
  {
    value: "20+",
    numericVal: 20,
    label: "WordPress Websites",
    iconName: "Globe",
  },
  {
    value: "30+",
    numericVal: 30,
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

export const any2DigitalExcelData: ExcelSheetData = {
  fileName: "Any2Digital_SEO_Audit_Report.xlsx",
  sheetName: "Audit Findings & Observations",
  summary: {
    totalUrls: 22,
    healthScore: 94,
    passedChecks: 18,
    criticalErrorsResolved: 7,
  },
  columns: [
    "Area",
    "Finding / Observation",
    "Priority",
    "Recommended Action",
    "Status"
  ],
  rows: [
    ["Site Positioning", "Clear digital marketing agency positioning with multiple service offerings.", "Low", "Keep homepage positioning focused on Digital Marketing Agency in India.", "Review"],
    ["Service Architecture", "Nine major service areas are clearly exposed.", "Low", "Maintain service hierarchy and add sub-services only where unique content/search demand exists.", "Review"],
    ["Homepage SEO", "Homepage communicates services and commercial proof, but targets many topics simultaneously.", "High", "Use one primary homepage topic and let individual service pages target specific commercial terms.", "Fix"],
    ["SEO Service Page", "SEO page has substantial service information and tool/process references.", "Medium", "Build supporting SEO subpages and a resource hub.", "Improve"],
    ["Repeated Testimonials", "Testimonials appear repeatedly across pages.", "High", "Reduce repetition; use a small relevant selection per page and create detailed client case studies.", "Fix"],
    ["Case Studies", "Campaign metrics and results are available on the site but are not fully developed into dedicated case studies.", "High", "Create detailed case-study pages with client, problem, strategy, period, metrics and methodology.", "Fix"],
    ["E-E-A-T", "About page provides company/team claims, but stronger author and expert evidence could be added.", "High", "Add team pages, author bios, certifications, professional profiles and stronger company information.", "Improve"],
    ["Local SEO", "Delhi/India positioning and city references are present.", "Medium", "Create only genuine, unique location pages for strategically important markets.", "Improve"],
    ["Google Business Profile", "Site uses the term GMB SEO.", "Medium", "Use Google Business Profile SEO as primary terminology, with GMB as a legacy/common term.", "Improve"],
    ["Internal Linking", "Service links exist, but contextual linking can be stronger.", "High", "Build service → guide → case study → service → conversion pathways.", "Improve"],
    ["Blog / Content", "Public search did not surface a substantial blog footprint.", "High", "Publish 2–4 strong, expert-led articles per month initially.", "Fix"],
    ["Keyword Architecture", "Commercial service intent is clear but keyword-to-page mapping should be formalized.", "High", "Map homepage, service, location and informational keywords to dedicated URLs.", "Fix"],
    ["Meta Titles / Descriptions", "Actual HTML metadata could not be reliably verified in the public crawl.", "Medium", "Verify every important URL and optimize title/meta for search intent and CTR.", "Verify"],
    ["H1 Strategy", "Homepage H1 is strong marketing copy but not highly keyword-specific.", "Medium", "Consider a keyword-relevant H1 while retaining the marketing hook as supporting copy.", "Improve"],
    ["Schema", "Schema implementation was not fully verified.", "Medium", "Audit and implement appropriate Organization, LocalBusiness, Service, BreadcrumbList, Article and Person schema.", "Verify"],
    ["Technical SEO", "Robots.txt, sitemap, canonicals, redirects and indexation need direct technical verification.", "Critical", "Run a crawler and validate against Google Search Console.", "Verify"],
    ["Core Web Vitals", "Public site claims were not independently verified.", "High", "Test real URLs with PageSpeed Insights, Lighthouse and Search Console.", "Verify"],
    ["Mobile SEO", "Mobile-first positioning is stated, but actual performance was not independently verified.", "Medium", "Test mobile CWV, scripts, images, fonts, animations and layout shifts.", "Verify"],
    ["AI / AEO / GEO", "Structured service explanations provide a foundation for AI/search visibility.", "Medium", "Add concise answer sections, FAQs, definitions, original data and citation-worthy content.", "Improve"],
    ["Testimonials / Proof", "Named testimonials and campaign claims are present.", "High", "Add context such as service, period, industry, methodology and supporting evidence where permitted.", "Improve"],
    ["Footer / Locations", "Long city/location list is present.", "Medium", "Replace broad lists with a smaller set of genuine location pages.", "Improve"],
    ["Overall Strategy", "Site has strong commercial foundations but needs more original information and evidence.", "High", "Prioritize case studies, expert content, E-E-A-T, internal linking and technical validation.", "Priority"],
  ],
  sheets: [
    {
      sheetName: "Audit Findings & Observations",
      columns: [
        "Area",
        "Finding / Observation",
        "Priority",
        "Recommended Action",
        "Status"
      ],
      rows: [
        ["Site Positioning", "Clear digital marketing agency positioning with multiple service offerings.", "Low", "Keep homepage positioning focused on Digital Marketing Agency in India.", "Review"],
        ["Service Architecture", "Nine major service areas are clearly exposed.", "Low", "Maintain service hierarchy and add sub-services only where unique content/search demand exists.", "Review"],
        ["Homepage SEO", "Homepage communicates services and commercial proof, but targets many topics simultaneously.", "High", "Use one primary homepage topic and let individual service pages target specific commercial terms.", "Fix"],
        ["SEO Service Page", "SEO page has substantial service information and tool/process references.", "Medium", "Build supporting SEO subpages and a resource hub.", "Improve"],
        ["Repeated Testimonials", "Testimonials appear repeatedly across pages.", "High", "Reduce repetition; use a small relevant selection per page and create detailed client case studies.", "Fix"],
        ["Case Studies", "Campaign metrics and results are available on the site but are not fully developed into dedicated case studies.", "High", "Create detailed case-study pages with client, problem, strategy, period, metrics and methodology.", "Fix"],
        ["E-E-A-T", "About page provides company/team claims, but stronger author and expert evidence could be added.", "High", "Add team pages, author bios, certifications, professional profiles and stronger company information.", "Improve"],
        ["Local SEO", "Delhi/India positioning and city references are present.", "Medium", "Create only genuine, unique location pages for strategically important markets.", "Improve"],
        ["Google Business Profile", "Site uses the term GMB SEO.", "Medium", "Use Google Business Profile SEO as primary terminology, with GMB as a legacy/common term.", "Improve"],
        ["Internal Linking", "Service links exist, but contextual linking can be stronger.", "High", "Build service → guide → case study → service → conversion pathways.", "Improve"],
        ["Blog / Content", "Public search did not surface a substantial blog footprint.", "High", "Publish 2–4 strong, expert-led articles per month initially.", "Fix"],
        ["Keyword Architecture", "Commercial service intent is clear but keyword-to-page mapping should be formalized.", "High", "Map homepage, service, location and informational keywords to dedicated URLs.", "Fix"],
        ["Meta Titles / Descriptions", "Actual HTML metadata could not be reliably verified in the public crawl.", "Medium", "Verify every important URL and optimize title/meta for search intent and CTR.", "Verify"],
        ["H1 Strategy", "Homepage H1 is strong marketing copy but not highly keyword-specific.", "Medium", "Consider a keyword-relevant H1 while retaining the marketing hook as supporting copy.", "Improve"],
        ["Schema", "Schema implementation was not fully verified.", "Medium", "Audit and implement appropriate Organization, LocalBusiness, Service, BreadcrumbList, Article and Person schema.", "Verify"],
        ["Technical SEO", "Robots.txt, sitemap, canonicals, redirects and indexation need direct technical verification.", "Critical", "Run a crawler and validate against Google Search Console.", "Verify"],
        ["Core Web Vitals", "Public site claims were not independently verified.", "High", "Test real URLs with PageSpeed Insights, Lighthouse and Search Console.", "Verify"],
        ["Mobile SEO", "Mobile-first positioning is stated, but actual performance was not independently verified.", "Medium", "Test mobile CWV, scripts, images, fonts, animations and layout shifts.", "Verify"],
        ["AI / AEO / GEO", "Structured service explanations provide a foundation for AI/search visibility.", "Medium", "Add concise answer sections, FAQs, definitions, original data and citation-worthy content.", "Improve"],
        ["Testimonials / Proof", "Named testimonials and campaign claims are present.", "High", "Add context such as service, period, industry, methodology and supporting evidence where permitted.", "Improve"],
        ["Footer / Locations", "Long city/location list is present.", "Medium", "Replace broad lists with a smaller set of genuine location pages.", "Improve"],
        ["Overall Strategy", "Site has strong commercial foundations but needs more original information and evidence.", "High", "Prioritize case studies, expert content, E-E-A-T, internal linking and technical validation.", "Priority"],
      ]
    },
    {
      sheetName: "Keyword Architecture",
      columns: [
        "Page Type",
        "Primary Keyword",
        "Secondary Keywords",
        "Purpose"
      ],
      rows: [
        ["Homepage", "digital marketing agency in India", "digital marketing company India; performance marketing agency India; digital marketing agency Delhi", "Core commercial positioning"],
        ["SEO Service", "SEO agency India", "SEO services India; SEO company Delhi", "Commercial SEO intent"],
        ["Google Ads", "Google Ads agency India", "Google Ads management India; PPC agency India", "Paid search service intent"],
        ["Meta Ads", "Meta Ads agency India", "Facebook advertising agency India; Instagram advertising agency India", "Paid social service intent"],
        ["Social Media", "social media marketing agency India", "social media management India", "Social service intent"],
        ["Location", "digital marketing agency Delhi", "digital marketing agency Gurgaon; digital marketing agency Noida; digital marketing agency Mumbai", "Local commercial intent"],
        ["Informational", "how much does SEO cost in India", "how long does SEO take; SEO audit checklist; Google Ads vs Meta Ads", "Top-of-funnel traffic and authority"],
      ]
    },
    {
      sheetName: "Implementation Roadmap",
      columns: [
        "Timeline",
        "Focus",
        "Tasks",
        "Priority"
      ],
      rows: [
        ["Days 1–15", "Technical Foundation", "Verify robots.txt, XML sitemap, GSC, GA4, canonicals, redirects, 404s, metadata, H1s, ALT text, schema and Core Web Vitals.", "Critical"],
        ["Days 16–30", "On-Page Restructuring", "Keyword mapping, homepage optimization, service-page optimization, internal linking, repeated-content cleanup, FAQs and trust signals.", "High"],
        ["Days 31–60", "Authority Building", "Publish 8–12 high-quality articles and 3–5 detailed case studies.", "High"],
        ["Days 61–90", "Expansion", "Create selected industry pages, location pages, service subpages, comparison content and AI-search content.", "Medium"],
        ["Ongoing", "Measurement", "Track impressions, clicks, CTR, positions, conversions, organic leads and indexed pages in Search Console/analytics.", "High"],
      ]
    }
  ]
};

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
    id: "any2digital-website",
    title: "Brandnex Technologies | AI-Powered Digital Marketing & Tech Agency",
    category: "Websites",
    description: "AI-powered digital marketing and technology solutions agency website for Brandnex Technologies (Delhi NCR, India). Showcasing AI-driven marketing, SEO, performance ads, website & app development, AI chatbots, and lead generation automation.",
    image: portfolioImages.recentWork.any2DigitalWebsite,
    tags: ["Brandnex Technologies", "AI Marketing", "Web & App Dev", "SEO & Paid Ads", "AI Chatbots"],
    metrics: "AI-Powered Digital Marketing & Tech Agency • brandnex.tech",
    link: "https://brandnex.tech/"
  },
  {
    id: "brandnex-dentists-landing",
    title: "Landing Page for Dentist Solutions",
    category: "Websites",
    description: "Dedicated dental clinic growth landing page for Brandnex Technologies covering Local Dental SEO & Google Business Profile optimization, targeted Google & Meta Ads for implants and aligners, 24/7 AI WhatsApp booking, and ROI tracking.",
    image: portfolioImages.recentWork.brandnexDentistsLanding,
    tags: ["Dental Marketing", "Local Dental SEO", "Google & Meta Ads", "AI Booking Bot", "Lead Tracking"],
    metrics: "Dental Clinic Growth Landing Page • brandnex.tech",
    link: "https://brandnex.tech/digital-marketing-services-for-dentists/"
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
    title: "AI-Powered Digital Marketing agency in Ghaziabad",
    category: "SEO Audits",
    description: "3-month Google Search Console Performance report (197 clicks, 1.14K impressions, 17.3% avg CTR, 7.5 avg position) paired with a 22-area technical SEO audit and 90-day growth roadmap.",
    image: "/assets/aistudio/see_a627004b.jpeg",
    tags: ["GSC Performance PDF", "197 Clicks", "1.14K Impressions", "17.3% Avg CTR", "Avg Pos 7.5"],
    metrics: "197 Clicks • 1.14K Impressions • 17.3% CTR • Pos 7.5",
    link: "https://any2digital.com/"
  },
  {
    id: "seo-audit-2",
    title: "Shanti Sahyog | Technical & On-Page SEO Audit Report",
    category: "SEO Audits",
    description: "Comprehensive 4-page SEO Audit Report for Shanti Sahyog (shantisahyog.org — Child Education & Community NGO in Delhi). Covers footer spam-link security cleanup, 10-area SEO scorecard, technical & on-page fixes, E-E-A-T, local SEO, and 90-day roadmap.",
    image: portfolioImages.recentWork.shantiSahyogAudit,
    tags: ["Shanti Sahyog", "shantisahyog.org", "SEO Scorecard", "E-E-A-T & Local SEO", "4-Page PDF"],
    metrics: "10 Audit Areas • 11 Prioritised Actions • 4-Page PDF",
    link: "https://shantisahyog.org/",
    pdfUrl: "/assets/aistudio/Shanti_Sahyog_Humanised_SEO_Audit_175aa8e2.pdf",
    excelData: {
      fileName: "Shanti_Sahyog_Humanised_SEO_Audit.pdf",
      sheetName: "SEO Scorecard",
      summary: {
        totalUrls: 10,
        healthScore: 72,
        passedChecks: 4,
        criticalErrorsResolved: 11,
      },
      columns: [
        "Area",
        "Rating",
        "What We Found"
      ],
      rows: [
        ["Security & site integrity", "Critical", "Unrelated spam links (~25 commercial links) appear in the footer. Needs security scan & clean-up."],
        ["Title & meta tags", "Good", "Title includes main keyword & location. Meta description still needs confirmation."],
        ["Heading structure", "Poor", "Multiple top-level H1 headings; some headings do not clearly describe the section."],
        ["Image optimisation", "Fair", "Some image filenames used as alt text; several images missing alt attributes."],
        ["Content quality", "Good", "Organisation mission, SDG links and programme descriptions are clear."],
        ["Content accuracy & polish", "Poor", "Placeholder text ('Team Name', 'Review Text') and grammar errors visible on live site."],
        ["Internal linking", "Fair", "Homepage links to few inner pages; some internal links still use HTTP instead of HTTPS."],
        ["Trust and E-E-A-T", "Good", "Mentions NGO registrations, 80G tax benefits, audited accounts and named team members."],
        ["Local SEO", "Fair", "Kalkaji New Delhi address & phone numbers listed, but structured local schema not confirmed."],
        ["Technical: speed, sitemap & schema", "Not assessed", "Check via PageSpeed Insights, Search Console and Screaming Frog crawl."]
      ],
      sheets: [
        {
          sheetName: "SEO Scorecard",
          columns: ["Area", "Rating", "What We Found"],
          rows: [
            ["Security & site integrity", "Critical", "Unrelated spam links (~25 commercial links) appear in the footer. Needs security scan & clean-up."],
            ["Title & meta tags", "Good", "Title includes main keyword & location. Meta description still needs confirmation."],
            ["Heading structure", "Poor", "Multiple top-level H1 headings; some headings do not clearly describe the section."],
            ["Image optimisation", "Fair", "Some image filenames used as alt text; several images missing alt attributes."],
            ["Content quality", "Good", "Organisation mission, SDG links and programme descriptions are clear."],
            ["Content accuracy & polish", "Poor", "Placeholder text ('Team Name', 'Review Text') and grammar errors visible on live site."],
            ["Internal linking", "Fair", "Homepage links to few inner pages; some internal links still use HTTP instead of HTTPS."],
            ["Trust and E-E-A-T", "Good", "Mentions NGO registrations, 80G tax benefits, audited accounts and named team members."],
            ["Local SEO", "Fair", "Kalkaji New Delhi address & phone numbers listed, but structured local schema not confirmed."],
            ["Technical: speed, sitemap & schema", "Not assessed", "Check via PageSpeed Insights, Search Console and Screaming Frog crawl."]
          ]
        },
        {
          sheetName: "Prioritised Recommendations",
          columns: ["Priority", "Action", "Impact", "Effort"],
          rows: [
            ["1", "Scan for malware, remove injected spam links, reset passwords and update WordPress/plugins.", "Critical", "Low to medium"],
            ["2", "Remove placeholder text ('Team Name', 'Review Text') and fix spelling/grammar errors.", "High", "Low"],
            ["3", "Fix heading structure (single H1), descriptive image alt text, and HTTP-to-HTTPS links.", "High", "Low"],
            ["4", "Add verified impact figures to the 'Lives Impacted' section as crawlable text.", "High", "Low"],
            ["5", "Write unique 150–160 char meta description and refine page titles.", "Medium", "Low"],
            ["6", "Run PageSpeed Insights and optimize Elementor render-blocking assets & images.", "High", "Medium"],
            ["7", "Create or update Google Business Profile for Kalkaji centre and align NAP citations.", "High", "Low"],
            ["8", "Add Organization / NGO / LocalBusiness schema and verify sitemap + robots.txt.", "Medium", "Low"],
            ["9", "Create dedicated programme & Tughlakabad location pages with contextual internal links.", "High", "High"],
            ["10", "Publish dated impact stories, news updates, and current newsletters.", "Medium", "Ongoing"],
            ["11", "Build relevant backlinks via partners, GuideStar India, NITI Aayog & local news.", "Medium", "Ongoing"]
          ]
        },
        {
          sheetName: "Suggested Timeline",
          columns: ["Phase", "Focus & Action Plan"],
          rows: [
            ["Days 1–30", "Security clean-up, fix homepage errors, headings & alt text, set up GSC & GBP, add meta descriptions."],
            ["Days 31–60", "Create dedicated programme pages, publish verified impact figures, improve PageSpeed & add schema."],
            ["Days 61–90", "Publish regular impact updates, begin outreach for backlinks & news coverage, track rankings & traffic."]
          ]
        }
      ]
    }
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
  },
  {
    id: "social-facebook-brandnex",
    title: "Facebook Page — Brandnex Technologies Pvt. Ltd.",
    category: "Socia Media Pages",
    description: "Official Facebook marketing agency page for Brandnex Technologies Pvt. Ltd. (Vaishali, Ghaziabad & Delhi, India) featuring AI-powered digital marketing, website development, branding, SEO, and business automation with 313 followers and 73 posts.",
    image: portfolioImages.recentWork.brandnexFacebook,
    tags: ["Facebook Page", "313 Followers", "73 Posts", "Brandnex Technologies", "Ghaziabad • Delhi"],
    metrics: "313 Followers • 377 Following • 73 Posts",
    link: "https://brandnex.tech/"
  }
];
