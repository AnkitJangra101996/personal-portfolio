import { Briefcase, Code, Terminal } from 'lucide-react';
import type { PersonalInfo, Stat, Skill, Experience, Project } from './types';

export const personalInfo: PersonalInfo = {
  name: 'Ankit Jangra',
  title: 'Senior Frontend Developer | JavaScript Specialist',
  tagline: 'Crafting scalable UIs and high-performance web apps with modern JavaScript.',
  bio: "Senior Frontend Developer with 4+ years of experience building high-performance web apps using React, TypeScript, and the MERN stack. Expert in creating scalable UIs, driving A/B testing, and delivering clean, maintainable code. Currently expanding backend expertise to transition into a Full Stack Developer role with a focus on technical leadership and end-to-end product development.",
  email: 'ankitjangra101996@gmail.com',
  location: 'Gurgaon, Haryana, India',
  resumeUrl: '#',
  social: {
    github: 'https://github.com/AnkitJangra101996',
    linkedin: 'https://www.linkedin.com/in/ankitjangra101996/',
    twitter: '#'
  }
};

export const stats: Stat[] = [
  { value: '4+', label: 'Years Experience' },
  { value: 'React', label: 'Frontend Expertise' },
  { value: 'MERN', label: 'Stack Proficiency' }
];

export const experience: Experience[] = [
  {
    id: 1,
    role: 'Senior Frontend Developer',
    company: 'Optiphoenix Xperts Pvt. Ltd.',
    duration: '2022 - present',
    description: 'Provide technical leadership and mentorship. Primary point of contact for clients like Kameleoon. Develop tailored A/B testing campaigns and ship new features focusing on performance, usability, and scalability. Maintain a clean, scalable codebase following modern patterns.',
    icon: Briefcase
  },
  {
    id: 2,
    role: 'Web Developer / SEO',
    company: 'SEO Scientist India Private Limited',
    duration: '2020 - 2022',
    description: 'Designed and developed responsive, user-friendly websites with a mobile-first approach. Executed advanced technical SEO strategies, leading to significant traffic and engagement growth. Managed full-cycle development including user dashboards and admin panels.',
    icon: Code
  },
  {
    id: 3,
    role: 'Web Developer',
    company: 'Why Shy Technologies',
    duration: '2019 - 2020',
    description: 'Delivered complete web applications through full-cycle development and cross-functional collaboration. Built and customized optimized WordPress sites using various page builders.',
    icon: Terminal
  }
];

export const skills: Skill[] = [
  { name: 'React', level: 9 },
  { name: 'JavaScript', level: 9 },
  { name: 'TypeScript', level: 8 },
  { name: 'Next.js', level: 8 },
  { name: 'Tailwind CSS', level: 9 },
  { name: 'Node.js', level: 7 },
  { name: 'A/B Testing', level: 9 },
  { name: 'MERN Stack', level: 8 },
  { name: 'HTML5/CSS', level: 9 },
  { name: 'Redux/Zustand', level: 8 },
  { name: 'Three.js/GSAP', level: 7 },
  { name: 'Git/Vercel', level: 8 }
];

export const projects: Project[] = [
  {
    id: 'abforge',
    title: 'ABForge',
    description: 'An AI-powered A/B test developer toolkit. Features a multi-provider AI code generator, a 12-rule deterministic code review engine, and a live sandboxed playground.',
    image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
    tech: ['Vanilla JS', 'Vite', 'Gemini AI', 'Monaco Editor'],
    links: {
      github: '#',
      live: '#'
    },
    featured: true
  },
  {
    id: 'ecommerce',
    title: 'NextGen E-commerce',
    description: 'A headless e-commerce storefront with complex 3D product configurators and buttery-smooth page transitions.',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'Three.js', 'Framer Motion', 'Zustand'],
    links: {
      github: '#',
      live: '#'
    },
    featured: false
  },
  {
    id: 'analytics',
    title: 'DataViz Dashboard',
    description: 'A real-time analytics dashboard rendering complex datasets into interactive 3D and 2D charts with high performance.',
    image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'D3.js', 'GSAP', 'WebGL'],
    links: {
      github: '#',
      live: '#'
    },
    featured: false
  },
  {
    id: 'portfolio',
    title: 'Immersive Portfolio',
    description: 'This very website. A showcase of scroll-driven storytelling using WebGL and advanced animation techniques.',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=800',
    tech: ['React', 'R3F', 'GSAP', 'Framer Motion'],
    links: {
      github: '#',
      live: '#'
    },
    featured: false
  }
];
