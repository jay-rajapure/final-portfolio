export interface Skill {
  name: string;
  category: "frontend" | "backend" | "database" | "tools";
  level: number; // percentage (e.g., 90 for 90%)
  icon: string; // lucide icon identifier
}

export interface Project {
  id: string;
  title: string;
  shortDesc: string;
  longDesc: string;
  features: string[];
  techStack: string[];
  role: string;
  architecture: string; // e.g. "MVC with Spring Boot & SPA Front-end"
  mockupType: "quickbyte" | "workbuddy";
  githubUrl?: string;
  demoUrl?: string;
}

export interface ContactMessage {
  name: string;
  email: string;
  subject: string;
  message: string;
}
