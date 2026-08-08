export interface SocialLinks {
  github: string;
  linkedin: string;
  twitter: string;
}

export interface PersonalInfo {
  name: string;
  title: string;
  tagline: string;
  email: string;
  resumeUrl: string;
  bio: string;
  social: SocialLinks;
  location: string
}

export interface Stat {
  label: string;
  value: string;
}

export interface Skill {
  name: string;
  level: number;
}

export interface Experience {
  id: string | number;
  role: string;
  company: string;
  duration: string;
  description: string;
  icon: any; // Using any for Lucide/React-icons temporarily
}

export interface ProjectLinks {
  github: string;
  live: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  tech: string[];
  links: ProjectLinks;
  featured: boolean;
}
