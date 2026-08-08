import { useState, useEffect } from 'react';
import { personalInfo } from '../data';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "./ThemeToggle";
import { smoothScrollTo } from "@/lib/utils";

export default function Navbar({ onOpenResume }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Experience', href: '#experience' },
    { name: 'Projects', href: '#projects' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 h-20 z-50 flex items-center transition-all duration-300 ${scrolled
          ? 'bg-background/80 backdrop-blur-xl border-b border-border shadow-xs'
          : 'bg-transparent border-b border-transparent'
        }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="font-extrabold text-xl tracking-tight interactive">
          {personalInfo.name.split(' ')[0]}
          <span className="text-primary">&nbsp;Jangra</span>
          <span className="text-primary">.</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              onClick={(e) => {
                e.preventDefault();
                smoothScrollTo(link.href, 1200);
              }}
              className="text-sm font-semibold text-muted-foreground hover:text-primary transition-colors cursor-pointer"
            >
              {link.name}
            </a>
          ))}

          <div className="flex items-center space-x-4 ml-4 border-l border-border pl-4">
            <ThemeToggle />
            <Button variant="default" onClick={onOpenResume}>
              Resume
            </Button>
          </div>
        </nav>

        {/* Mobile Menu Toggle & Theme */}
        <div className="flex md:hidden items-center space-x-2 z-50">
          <ThemeToggle />
          <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </Button>
        </div>

        {/* Mobile Nav Overlay */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.2 }}
              className="fixed top-20 left-0 right-0 bg-background border-b border-border shadow-lg p-6 flex flex-col space-y-6 md:hidden"
            >
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    setMobileMenuOpen(false);
                    smoothScrollTo(link.href, 1200);
                  }}
                  className="text-lg font-semibold text-foreground cursor-pointer"
                >
                  {link.name}
                </a>
              ))}
              <Button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenResume();
                }}
                className="w-full mt-4 py-6 text-md"
              >
                Download Resume
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
