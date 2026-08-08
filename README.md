<div align="center">
  <img src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200&h=400" alt="Portfolio Banner" />

  <br />
  <br />

  <h1>🚀 Ankit Jangra | 3D Creative Portfolio</h1>
  
  <p>
    <strong>A next-generation, immersive 3D web portfolio built with React, Three.js, and Supabase.</strong>
  </p>

  <p>
    <img src="https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB" alt="React" />
    <img src="https://img.shields.io/badge/Vite-B73BFE?style=for-the-badge&logo=vite&logoColor=FFD62E" alt="Vite" />
    <img src="https://img.shields.io/badge/ThreeJs-black?style=for-the-badge&logo=three.js&logoColor=white" alt="Three.js" />
    <img src="https://img.shields.io/badge/Tailwind_CSS-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS" />
    <img src="https://img.shields.io/badge/Supabase-181818?style=for-the-badge&logo=supabase&logoColor=white" alt="Supabase" />
  </p>
</div>

<hr />

## ✨ Features

- 🌌 **Immersive 3D Environments:** Interactive particle systems, floating geometries, and an incredibly smooth loading screen built using `React Three Fiber` and `Drei`.
- 🤖 **Local Smart AI Assistant:** A custom-built, 100% local intent-matching engine that acts as a personal AI assistant in the bottom right corner—capable of instantly answering questions about skills, projects, and contact info *without* needing an external API key.
- 🎨 **Glassmorphic UI & GSAP Animations:** A stunning, premium aesthetic featuring dark mode, glassmorphism, and buttery-smooth scroll animations powered by GSAP.
- ☁️ **Supabase Backend Integration:** Dynamic project fetching and resume download tracking, all wired up to a PostgreSQL database on Supabase.
- 📈 **Production-Ready Polish:** Fully optimized with Vercel Analytics, Speed Insights, comprehensive Open Graph SEO tags, and a custom 3D "Lost in Space" 404 page.

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18 + Vite (TypeScript)
- **3D Engine:** Three.js + React Three Fiber + React Three Drei
- **Styling:** Tailwind CSS + Shadcn UI
- **Animations:** Framer Motion + GSAP (ScrollTrigger)
- **Backend / Database:** Supabase (PostgreSQL)
- **Analytics & Hosting:** Vercel

---

## 🚀 Getting Started

To run this project locally, follow these steps:

### 1. Clone the repository
```bash
git clone https://github.com/AnkitJangra101996/personal-portfolio.git
cd personal-portfolio
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Variables
Create a `.env.local` file in the root directory and add your Supabase keys:
```env
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
```

### 4. Database Setup
Go to your Supabase project's SQL Editor and run the script found in `src/lib/schema.sql` (or see the walkthrough notes) to generate the required `projects` and `resume_downloads` tables.

### 5. Start the development server
```bash
npm run dev
```
Navigate to `http://localhost:5173` to see the portfolio in action!

---

## 🌐 Deployment

This project is optimized for a zero-config deployment on [Vercel](https://vercel.com).
1. Import your GitHub repository to Vercel.
2. Add your two Supabase keys to the Vercel **Environment Variables**.
3. Click **Deploy**. The Vercel Analytics and Speed Insights will automatically begin tracking once live!

---

<div align="center">
  <p>Built with ❤️ by Ankit Jangra</p>
  <a href="https://linkedin.com/in/ankitjangra">LinkedIn</a> • <a href="https://github.com/AnkitJangra101996">GitHub</a>
</div>
