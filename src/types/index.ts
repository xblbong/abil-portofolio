export type ProjectType = "web" | "design" | "photography" | "video";

export interface GalleryImage {
  src: string;
  alt: string;
  aspect?: "landscape" | "square" | "portrait";
  layout?: "full" | "wide" | "half";
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  category: ProjectType;
  role: string;
  clientOrOrg: string;
  year: string;
  summary: string;
  overview: string;
  techStack: string[];
  challenges: string[];
  solution: string;
  deliverables: string[];
  outcomes: string[];
  galleryImages: GalleryImage[];
  repoUrl?: string;
  liveUrl?: string;
  liveStatus?: "live" | "archived";
  featured?: boolean;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Tools' | 'Others';
  level?: number;
}

export interface ExperienceItem {
  id: string;
  category: "professional" | "leadership";
  title: string;
  company: string;
  period: string;
  points: string[];
  impact: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  category: "Technical" | "Academic" | "Frontend" | "Leadership";
  image_url: string;
  cert_url?: string;
  featured?: boolean;
}