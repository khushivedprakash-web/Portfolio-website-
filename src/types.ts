export interface ServiceItem {
  id: string;
  title: string;
  badgeType?: 'image' | 'svg';
  badgeUrl: string;
  badgeLabel: string;
  badgeCategory: string;
  accentColor: string;
  description: string;
  details: {
    features: string[];
    timeline: string;
    deliverables: string[];
  };
}

export interface EducationItem {
  period: string;
  degree: string;
  institution: string;
  gradeOrFocus?: string;
}

export interface ExperienceItem {
  period: string;
  role: string;
  company: string;
  description?: string;
  highlights?: string[];
}

export interface StatItem {
  value: string;
  numericVal: number;
  label: string;
  iconName: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: 'Websites' | 'SEO Audits' | 'Socia Media Pages' | 'AI Websites' | 'WordPress' | 'SEO & Marketing' | 'Content Creation' | string;
  description: string;
  image: string;
  tags: string[];
  metrics?: string;
  link?: string;
}
