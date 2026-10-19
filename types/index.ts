export interface Service {
  id: string;
  icon: string;
  image?: string;
  title: string;
  description: string;
  tags: string[];
  depth: string;
}

export interface CaseStudy {
  id: string;
  industry: string;
  location: string;
  title: string;
  description: string;
  problem: string;
  architecture: string;
  technologies: string[];
  metrics: Metric[];
  status: "deployed" | "concept" | "poc";
}

export interface Metric {
  value: string;
  label: string;
}

export interface ProcessStep {
  number: string;
  label: string;
  description: string;
  detail: string;
  deliverable: string;
}

export interface NavItem {
  label: string;
  href: string;
}

export interface ContactFormData {
  name: string;
  company: string;
  email: string;
  industry: string;
  message: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  email: string;
  location: string;
  registration: string;
}
