export type Category = 'Websites' | 'Data Analysis' | 'Graphic Design';

export interface Project {
  id: string;
  title: string;
  category: Category;
  summary: string;
  description: string;
  tags: string; // comma separated
  status: 'Live' | 'Demo';
  link_url: string; // '' = request a demo
  image_url: string; // '' = designed visual panel
  accent: string; // hex used by the visual panel
  featured: boolean;
  published: boolean;
  sort_order: number;
}

export interface Post {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  body: string; // paragraphs separated by blank lines; lines starting "## " are headings
  category: string;
  cover_url: string;
  accent: string;
  status: 'published' | 'draft';
  published_at: string; // ISO date
}

export interface Pkg {
  id: string;
  name: string;
  service: string; // Website Design | Data Analysis | Graphic Design
  price_from: number; // naira
  period: string; // e.g. "one-time"
  blurb: string;
  features: string; // one per line
  highlighted: boolean;
  sort_order: number;
}

export interface Service {
  id: string;
  title: string;
  summary: string;
  items: string; // one per line
  icon: string; // short glyph/letters shown in a badge
  sort_order: number;
}

export interface Tool {
  id: string;
  name: string;
  level: number; // 0-100, owner-editable
  sort_order: number;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  quote: string;
  published: boolean;
}

export interface OrderEnquiry {
  id: string;
  reference: string;
  name: string;
  phone: string;
  email: string;
  service: string;
  package_name: string;
  budget: string;
  timeline: string;
  message: string;
  status: 'new' | 'handled';
  created_at: string;
}

export interface Settings {
  id: number;
  name: string;
  role: string;
  headline: string;
  intro: string;
  photo_url: string;
  phone: string;
  whatsapp: string; // digits only, international format
  email: string;
  location: string;
  linkedin: string;
  github: string;
  tiktok: string;
  substack: string;
}
