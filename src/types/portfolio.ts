export type Lang = 'th' | 'en';
export type AccentKey = 'emerald' | 'cobalt' | 'amber' | 'violet';
export type ProjectCategory =
  | 'all'
  | 'web-ui'
  | 'iot-system'
  | 'ux-dataviz'
  | 'hackathon'
  | 'other';
export type SkillCategory = 'all' | 'frontend' | 'fullstack' | 'iot-ai';
export type JourneyType = 'experience' | 'award' | 'cert';

export interface ExternalLink {
  id: string;
  label: string;
  url: string;
}

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  year: string;
  featured?: boolean;
  coverImage?: string;
  gallery?: string[];
  title: Record<Lang, string>;
  subtitle: Record<Lang, string>;
  roleTag: Record<Lang, string>;
  impactBadge: Record<Lang, string>;
  summary: Record<Lang, string>;
  problem: Record<Lang, string>;
  approach: Record<Lang, string>;
  outcome: Record<Lang, string>;
  stack: string[];
  externalLinks?: ExternalLink[];
  links?: {
    github?: string;
    demo?: string;
  };
}

export interface ExperienceItem {
  id: string;
  period: string;
  image?: string;
  title: Record<Lang, string>;
  org: Record<Lang, string>;
  type: JourneyType;
  detail: Record<Lang, string>;
  highlight?: Record<Lang, string>;
}

export interface SkillItem {
  id: string;
  name: string;
  note: Record<Lang, string>;
}

export interface SkillGroup {
  id: string;
  category: Exclude<SkillCategory, 'all'>;
  title: Record<Lang, string>;
  items: SkillItem[];
}

export interface RoleLens {
  key: string;
  label: string;
  title: Record<Lang, string>;
  desc: Record<Lang, string>;
}

export type StatIconKey = 'graduation' | 'award' | 'sparkles' | 'tv' | 'code';

export interface StatCardItem {
  id: string;
  icon: StatIconKey;
  topTag: string;
  value: Record<Lang, string>;
  label: Record<Lang, string>;
}

export interface MarqueeItem {
  id: string;
  image: string;
  caption: Record<Lang, string>;
}

export interface ProfileData {
  avatar: string;
  en: {
    name: string;
    nickname: string;
    roleTitle: string;
    location: string;
    university: string;
    gpax: string;
    badge: string;
    greeting: string;
    headline: string;
    subheadline: string;
    grantsValue: string;
    grantsLabel: string;
    hackathonValue: string;
    hackathonLabel: string;
    mediaValue: string;
    mediaLabel: string;
    gpaxLabel: string;
  };
  th: {
    name: string;
    nickname: string;
    roleTitle: string;
    location: string;
    university: string;
    gpax: string;
    badge: string;
    greeting: string;
    headline: string;
    subheadline: string;
    grantsValue: string;
    grantsLabel: string;
    hackathonValue: string;
    hackathonLabel: string;
    mediaValue: string;
    mediaLabel: string;
    gpaxLabel: string;
  };
  contact: {
    email: string;
    phone: string;
    github: string;
    linkedin: string;
    instagram: string;
  };
  roleTags: string[];
  stats: StatCardItem[];
  lenses: RoleLens[];
}

export interface PortfolioData {
  version: number;
  publishedAt: string;
  adminPassHash: string;
  profile: ProfileData;
  projects: ProjectItem[];
  skills: SkillGroup[];
  experiences: ExperienceItem[];
  marquee: MarqueeItem[];
}
