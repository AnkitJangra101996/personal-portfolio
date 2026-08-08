import { useState, useEffect } from 'react';
import { Canvas } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import Navbar from './components/Navbar';
import Hero from './sections/Hero';
import About from './sections/About';
import Experience from './sections/Experience';
import Projects from './sections/Projects';
import Collaboration from './sections/Collaboration';
import Contact from './sections/Contact';
import Skills from './sections/Skills';
import Loader from './components/Loader';
import ResumeModal from './components/ResumeModal';
import AIAssistant from './components/AIAssistant';
import NotFound from './sections/NotFound';
import MorphParticles from './three/MorphParticles';
import { Routes, Route } from 'react-router-dom';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

function Home() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const [isResumeModalOpen, setIsResumeModalOpen] = useState(false);

  useEffect(() => {
    // Simulate loading time for 3D assets
    const timer = setTimeout(() => {
      setIsLoaded(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      {showLoader && (
        <Loader 
          isLoaded={isLoaded} 
          onComplete={() => setShowLoader(false)} 
        />
      )}
      {/* 3D Canvas Background */}
      <div id="canvas-container" className="fixed inset-0 z-[-1] pointer-events-none">
        <Canvas camera={{ position: [0, 0, 10], fov: 45 }}>
          <ambientLight intensity={0.5} />
          <directionalLight position={[10, 10, 5]} intensity={1} />
          <Environment preset="city" />
          <MorphParticles />
        </Canvas>
      </div>
      
      {/* HTML Content Overlay */}
      <div id="app-content" className="relative z-10 text-foreground">
        <Navbar onOpenResume={() => setIsResumeModalOpen(true)} />
        
        <main>
          <Hero />
          <About />
          <Experience />
          <Skills />
          <Projects />
          <Collaboration />
          <Contact />
        </main>

        <footer className="py-8 text-center text-muted-foreground text-sm border-t border-border mt-12">
          <p>© {new Date().getFullYear()} Ankit Jangra. Built with React, Tailwind, Shadcn & Three.js.</p>
        </footer>
      </div>

      <ResumeModal 
        isOpen={isResumeModalOpen} 
        onClose={() => setIsResumeModalOpen(false)} 
      />

      <AIAssistant />
    </>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Analytics />
      <SpeedInsights />
    </>
  );
}
