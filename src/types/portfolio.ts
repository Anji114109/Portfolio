export type SkillIconKey =
  | "code"
  | "cpu"
  | "sparkles"
  | "layers"
  | "database"
  | "cloud"
  | "terminal"
  | "workflow"
  | "braces"
  | "network"
  | "shield"
  | "gauge";

export type SocialIconKey =
  | "github"
  | "linkedin"
  | "leetcode"
  | "facebook"
  | "instagram"
  | "threads"
  | "twitter"
  | "mail"
  | "phone"
  | "globe"
  | "file-text";

export interface NavItem {
  label: string;
  href: string;
  sectionId?: string;
}

export interface PortraitConfig {
  src: string;
  alt: string;
  mode: "cover" | "transparent";
  aspectRatio?: "4/5" | "1/1" | "3/4";
  isPlaceholder?: boolean;
  caption?: string;
}

export interface FocusPillar {
  id: string;
  index: string;
  title: string;
  summary: string;
  tags: string[];
}

export interface ProfileHighlight {
  label: string;
  value: string;
}

export interface ProfileData {
  brandMark: string;
  brandTitle: string;
  name: string;
  roleLabel: string;
  availabilityLabel?: string;
  locationLabel: string;
  heroHeadline: string;
  heroSubheadline: string;
  primaryCtaLabel: string;
  primaryCtaHref: string;
  secondaryCtaLabel: string;
  secondaryCtaHref: string;
  email: string;
  phone?: string;
  resumeUrl?: string;
  resumeLabel?: string;
  portrait: PortraitConfig;
  about: {
    eyebrow: string;
    heading: string;
    lead: string;
    paragraphs: string[];
    pillars: FocusPillar[];
    highlights: ProfileHighlight[];
  };
  contact: {
    eyebrow: string;
    heading: string;
    description: string;
    formEnabled: boolean;
  };
  footer: {
    tagline: string;
    copyrightOwner: string;
  };
}

export interface SkillItem {
  name: string;
  context?: string;
  icon: SkillIconKey;
}

export interface SkillCategory {
  id: string;
  index: string;
  title: string;
  description?: string;
  icon: SkillIconKey;
  items: SkillItem[];
}

export type ProjectFilterGroup =
  | "All"
  | "Full Stack"
  | "AI & NLP"
  | "Backend & Auth"
  | "Security";

export interface ArchitectureLayer {
  layerName: string;
  nodes: string[];
  description?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface Project {
  slug: string;
  title: string;
  subtitle?: string;
  category: string;
  categories: string[];
  filterGroups: ProjectFilterGroup[];
  year?: string;
  role?: string;
  featured: boolean;
  shortDescription: string;
  overview: string;
  problemStatement?: string;
  solution?: string;
  techStack: string[];
  features: string[];
  implementationDetails?: string[];
  challengesAndLearnings?: string[];
  contributionNote?: string;
  securityNote?: string;
  repositoryStatus?: string;
  coverImage: string;
  coverAlt: string;
  coverRole?: "cover" | "logo";
  screenshots: ProjectScreenshot[];
  architecture?: {
    imageSrc?: string;
    imageAlt?: string;
    caption: string;
    layers: ArchitectureLayer[];
  };
  githubUrl?: string;
  liveUrl?: string;
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  duration: string;
  location?: string;
  description: string;
  responsibilities?: string[];
  achievements?: string[];
  certificateUrl?: string;
  certificateLabel?: string;
  logoSrc?: string;
  logoAlt?: string;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  field?: string;
  duration: string;
  location?: string;
  result?: string;
  details?: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  date?: string;
  credentialId?: string;
  credentialUrl?: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  issuer?: string;
  category?: string;
  date?: string;
  description: string;
  proofUrl?: string;
}

export interface CodingProfileItem {
  id: string;
  platform: string;
  username: string;
  url: string;
  icon: SocialIconKey;
}

export interface SocialLink {
  id: string;
  label: string;
  handle: string;
  href: string;
  icon: SocialIconKey;
}
