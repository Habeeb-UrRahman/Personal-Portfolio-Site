
import { useEffect } from 'react';
import { Navigation } from '@/components/Navigation';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Experience } from '@/components/Experience';
import { Projects } from '@/components/Projects';
import { DynamicSections } from '@/components/DynamicSections';
import { Education } from '@/components/Education';
import { Skills } from '@/components/Skills';
import { Connect } from '@/components/Connect';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ScrollAnimations } from '@/components/ScrollAnimations';
import { BackgroundEffects } from '@/components/BackgroundEffects';
import { AnimatedBackground } from '@/components/AnimatedBackground';

import { ThemeProvider } from '@/components/ThemeProvider';

const Index = () => {
  useEffect(() => {
    // Smooth scrolling for anchor links
    const handleClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
        e.preventDefault();
        const id = target.getAttribute('href')?.substring(1);
        if (id) {
          const element = document.getElementById(id);
          if (element) {
            element.scrollIntoView({
              behavior: 'smooth',
              block: 'start'
            });
          }
        }
      }
    };

    document.addEventListener('click', handleClick);
    return () => document.removeEventListener('click', handleClick);
  }, []);

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted/20 text-foreground transition-colors duration-300 overflow-x-hidden">
        <ScrollAnimations />
        <BackgroundEffects />
        <AnimatedBackground />
        
        <Navigation />
        
        <main className="relative">
          <Hero />
          <div className="space-y-0">
            <About />
            <Experience />
            <Projects />
            <DynamicSections />
            <Education />
            <Skills />
            <Connect />
            <Contact />
          </div>
        </main>
        
        <Footer />
      </div>
    </ThemeProvider>
  );
};

export default Index;
