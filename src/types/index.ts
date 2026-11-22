export type CategoryType = 
  | 'All Projects'
  | 'Video Editing'
  | 'Cinematic Reels'
  | 'Promotional Videos'
  | 'Wedding Films'
  | 'Motion Graphics'
  | 'Social Media Videos'
  | 'After Effects Projects'
  | 'Web Development';

export interface Project {
  id: string | number;
  title: string;
  category: CategoryType;
  primaryCategory: string;
  description: string;
  thumbnail: string;
  videoUrl?: string;
  fileIds?: string[];
  fileId?: string;
  duration?: string;
  aspectRatio?: '16:9' | '9:16' | '1:1' | '2.39:1';
  tools: string[];
  client?: string;
  year?: string;
  featured?: boolean;
  fps?: string;
  resolution?: string;
  tags?: string[];
  liveUrl?: string;
  githubUrl?: string;
}

export interface PackageTier {
  name: string;
  tagline: string;
  priceEstimate?: string;
  turnaround: string;
  revisions: string;
  deliverables: string[];
  recommended?: boolean;
}

export interface Service {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  iconName: string;
  deliverablesSummary: string[];
  badge?: string;
  focus: 'primary' | 'secondary';
  packages: PackageTier[];
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company?: string;
  text: string;
  rating: number;
  avatar?: string;
}

export interface SoftwareSkill {
  name: string;
  level: number;
  category: 'Video' | 'Motion' | 'Color' | 'Graphics' | 'Code';
  description: string;
  iconName?: string;
}

export interface ContactFormData {
  name: string;
  email: string;
  projectType: string;
  budget?: string;
  message: string;
}
