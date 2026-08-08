import { motion } from 'framer-motion';
import { personalInfo } from '../data';
import { ChevronDown } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { smoothScrollTo } from "@/lib/utils";

export default function Hero() {
  const nameLetters = personalInfo.name.split('');

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.08,
        delayChildren: 0.5,
      },
    },
  };

  const letterVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { type: 'spring', damping: 12, stiffness: 200 },
    },
  };

  return (
    <section 
      id="home" 
      className="min-h-screen flex flex-col justify-center relative px-6 z-10 overflow-hidden pt-20 lg:pt-0"
    >
      <div className="container mx-auto relative z-10 pointer-events-none flex flex-col-reverse lg:flex-row items-center justify-between gap-12 lg:gap-8 h-full">
        
        {/* Text Content */}
        <div className="flex-1 flex flex-col justify-center mt-8 lg:mt-0 items-center lg:items-start text-center lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-primary font-semibold tracking-[0.2em] uppercase text-sm mb-4"
          >
            Hello, I'm
          </motion.div>

          <motion.h1 
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="text-[clamp(3rem,8vw,6rem)] font-extrabold leading-[1.1] tracking-tight mb-4 flex flex-wrap justify-center lg:justify-start"
          >
            {nameLetters.map((letter, i) => (
              <motion.span 
                key={i} 
                // variants={letterVariants}
                className="inline-block drop-shadow-xs"
              >
                {letter === ' ' ? '\u00A0' : letter}
              </motion.span>
            ))}
            <motion.span 
              // variants={letterVariants}
              className="text-primary"
            >
              .
            </motion.span>
          </motion.h1>

          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="text-[clamp(1.5rem,4vw,2.5rem)] font-medium text-muted-foreground max-w-[600px] mb-8 leading-snug"
          >
            {personalInfo.title}
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="text-lg text-muted-foreground max-w-[500px] mb-12"
          >
            {personalInfo.tagline}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.9 }}
            className="flex gap-4 pointer-events-auto"
          >
            <Button asChild size="lg">
              <a href="#projects" onClick={(e) => { e.preventDefault(); smoothScrollTo('#projects', 1200); }}>View Projects</a>
            </Button>
            <Button asChild variant="outline" size="lg">
              <a href="#contact" onClick={(e) => { e.preventDefault(); smoothScrollTo('#contact', 1200); }}>Contact Me</a>
            </Button>
          </motion.div>
        </div>

        {/* Image Content */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8, filter: 'blur(10px)' }}
          animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
          transition={{ duration: 1.2, delay: 0.8, type: 'spring', damping: 20 }}
          className="flex-1 flex justify-center lg:justify-end items-center pointer-events-auto relative w-full max-w-md lg:max-w-none mt-16 lg:mt-0"
        >
          {/* Animated background glow */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.6, 0.3],
              rotate: [0, 90, 0]
            }}
            transition={{ repeat: Infinity, duration: 8, ease: 'easeInOut' }}
            className="absolute inset-0 bg-primary/40 blur-[100px] rounded-full z-0 max-w-[80%] max-h-[80%] m-auto"
          />

          <motion.div 
            animate={{ y: [-12, 12, -12], rotateZ: [-1, 1, -1] }}
            transition={{ repeat: Infinity, duration: 6, ease: 'easeInOut' }}
            className="relative z-10 w-64 h-80 sm:w-72 sm:h-96 lg:w-[360px] lg:h-[480px] xl:w-[420px] xl:h-[560px] rounded-[2rem] overflow-hidden border-4 border-primary/20 shadow-[0_0_60px_-15px_rgba(0,0,0,0.5)] dark:shadow-[0_0_60px_-15px_rgba(255,255,255,0.1)] group ring-1 ring-white/10"
          >
            <img 
              src="/profile.jpg" 
              alt={personalInfo.name} 
              className="object-cover w-full h-full transition-transform duration-1000 ease-out group-hover:scale-110"
            />
            {/* Elegant overlay gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-background/20 to-transparent opacity-80 group-hover:opacity-40 transition-opacity duration-700"></div>
          </motion.div>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-muted-foreground text-sm cursor-pointer z-10 pointer-events-auto"
        onClick={() => {
          smoothScrollTo('#about', 1200);
        }}
      >
        <span>Scroll to explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ChevronDown className="h-5 w-5" />
        </motion.div>
      </motion.div>
    </section>
  );
}
