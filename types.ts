export enum AppStep {
  CONTENT = 0,
  CONTEXT = 1,
  DESIGN = 2,
  REVIEW = 3,
  GENERATING = 4,
  COMPLETE = 5,
}

export type SlideLayout = 'title' | 'title-and-content' | 'section-header' | 'two-content';

export interface SlideSchema {
  title: string;
  layout: SlideLayout;
  bullets: string[];
  speakerNotes: string;
  imageDescription?: string; // Prompt for image generation
}

export interface PresentationSchema {
  title: string;
  subtitle: string;
  slides: SlideSchema[];
}

export interface FormData {
  // Step 1: Content
  sourceText: string;
  
  // Step 2: Context
  purpose: string;
  audience: string;
  tone: string;
  
  // Step 3: Design
  slideCount: number;
  useImages: boolean;
  includeNotes: boolean;
  themeColor: string; // Hex code
  logoUrl?: string; // Optional logo
}

export const DEFAULT_FORM_DATA: FormData = {
  sourceText: '',
  purpose: 'Informative',
  audience: 'General',
  tone: 'Professional',
  slideCount: 5,
  useImages: true,
  includeNotes: true,
  themeColor: '#3B82F6', // Blue-500
};

export const THEME_COLORS = [
  { name: 'Blue', value: '#3B82F6' },
  { name: 'Indigo', value: '#6366F1' },
  { name: 'Emerald', value: '#10B981' },
  { name: 'Rose', value: '#F43F5E' },
  { name: 'Amber', value: '#F59E0B' },
  { name: 'Slate', value: '#64748B' },
];

export const LAYOUT_STYLES = [
  'Standard',
  'Minimal',
  'Corporate',
  'Creative'
];