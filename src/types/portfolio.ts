export type ProjectCategory = 
  | 'All Projects'
  | 'Cinematic Edits'
  | 'Wedding Films'
  | 'Reels & Shorts'
  | 'Motion Graphics'
  | 'Color Grading'
  | 'Car Video Editing'
  | 'Game Edits';

export interface Project {
  id: string;
  title: string;
  category: ProjectCategory;
  client: string;
  year: string;
  duration: string;
  aspectRatio: '16:9' | '9:16' | '2.39:1' | '4:5';
  software: string[];
  shortDescription: string;
  fullDescription: string;
  editingProcess: string[];
  thumbnailUrl: string;
  videoUrl?: string; // Direct MP4 or high quality embeddable demo video
  videoFallbackUrl?: string; // used if videoUrl fails to load (e.g. CDN unreachable)
  externalUrl?: string; // Direct external link (e.g. YouTube) that opens when clicked
  isFeatured?: boolean;
  colorGradeTags?: string[];
  gridSpan?: 'normal' | 'wide' | 'tall';
  hidden?: boolean; // keep the entry but don't show it on the site
  previewUrl?: string; // short muted clip that plays when the card is hovered
  breakdown?: EditBreakdownData; // shot-by-shot cut map shown in the project preview
}

export interface EditBreakdownData {
  duration: number; // seconds
  shotStarts: number[]; // start time (s) of every shot, first is 0
  spriteUrl: string; // one thumbnail per shot, tiled left-to-right in a single row
}

export interface Service {
  id: string;
  number: string;
  title: string;
  shortDesc: string;
  details: string[];
  deliverables: string[];
  turnaround: string;
  iconName: string;
}

export interface SoftwareTool {
  id: string;
  name: string;
  tagline: string;
  description: string;
  accentColor: string;
  skills: string[];
  versionText: string;
  primaryUse: string;
}

export interface Testimonial {
  id: string;
  clientName: string;
  clientRole: string;
  projectType: string;
  companyOrChannel?: string;
  quote: string;
  avatarUrl?: string;
  rating: number;
}
