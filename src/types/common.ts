export interface Project {
  id: string;
  title: string;
  slug: string;
  category: string;
  description: string;
  location: string;
  budget: string;
  duration: string;
  status: 'completed' | 'in-progress' | 'planned';
  images: string[];
  video?: string;
  completionDate: string;
  client: string;
  architect: string;
  features: string[];
  timeline: TimelineEvent[];
}

export interface TimelineEvent {
  date: string;
  title: string;
  description: string;
  completed: boolean;
}

export interface Service {
  id: string;
  title: string;
  slug: string;
  description: string;
  longDescription: string;
  icon: string;
  image: string;
  features: string[];
  process: ProcessStep[];
}

export interface ProcessStep {
  step: number;
  title: string;
  description: string;
  icon: string;
}

export interface BlogPost {
  id: string;
  title: string;
  slug: string;
  excerpt: string;
  content: string;
  image: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
  tags: string[];
  featured: boolean;
}

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  bio: string;
  social: {
    linkedin?: string;
    twitter?: string;
    email?: string;
  };
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  image: string;
  content: string;
  rating: number;
}

export interface Career {
  id: string;
  title: string;
  department: string;
  location: string;
  type: 'full-time' | 'part-time' | 'contract' | 'remote';
  description: string;
  requirements: string[];
  benefits: string[];
  salary: string;
  postedDate: string;
}

export interface FAQ {
  id: string;
  question: string;
  answer: string;
  category: string;
}

export interface Partner {
  id: string;
  name: string;
  logo: string;
  url: string;
}

export interface Award {
  id: string;
  title: string;
  organization: string;
  year: number;
  description: string;
  image: string;
}

export interface QuoteFormData {
  projectType: string;
  budget: string;
  timeline: string;
  location: string;
  name: string;
  email: string;
  phone: string;
  company: string;
  description: string;
  files: File[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
}

export interface Stat {
  value: number;
  suffix: string;
  label: string;
  icon: string;
}