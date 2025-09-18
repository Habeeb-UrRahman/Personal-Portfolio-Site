
import React from 'react';
import { Button } from '@/components/ui/button';
import { Github, Linkedin } from 'lucide-react';

export const Hero: React.FC = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({
      behavior: 'smooth'
    });
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Enhanced background shapes */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/5 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-secondary/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="animate-fade-in space-y-8 max-w-4xl mx-auto">
          {/* Larger Profile Image */}
          <div className="mx-auto w-32 h-32 sm:w-36 sm:h-36 lg:w-40 lg:h-40 rounded-full bg-gradient-to-br from-primary to-secondary p-1 animate-scale-in">
            <img 
              src="/assets/habeeb-profile.png" 
              alt="Habeeb Ur Rahman" 
              className="w-full h-full rounded-full object-cover border-2 border-background" 
            />
          </div>

          {/* Enhanced Main Content */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight">
              Hi, I'm{' '}
              <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                Habeeb Ur Rahman
              </span>
            </h1>

            <div className="space-y-4">
              <p className="text-xl sm:text-2xl lg:text-3xl text-muted-foreground font-medium">
                AI & ML Developer
              </p>
              <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                Building intelligent systems to solve real-world problems
              </p>
            </div>

            {/* Enhanced Social Links */}
            <div className="flex justify-center items-center space-x-6 pt-4">
              <a 
                href="https://linkedin.com/in/habeeb-urrahman" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-4 rounded-full bg-card border border-border/50 card-hover"
              >
                <Linkedin className="w-6 h-6 text-foreground hover:text-primary transition-colors" />
              </a>
              <a 
                href="https://github.com/habeeb-urrahman" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="p-4 rounded-full bg-card border border-border/50 card-hover"
              >
                <Github className="w-6 h-6 text-foreground hover:text-primary transition-colors" />
              </a>
            </div>

            {/* Enhanced CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6">
              <Button 
                onClick={scrollToProjects} 
                size="lg" 
                className="px-8 py-3 text-lg font-medium card-hover"
              >
                View My Work
              </Button>
              <Button 
                onClick={scrollToAbout} 
                variant="outline" 
                size="lg" 
                className="px-8 py-3 text-lg font-medium card-hover"
              >
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
