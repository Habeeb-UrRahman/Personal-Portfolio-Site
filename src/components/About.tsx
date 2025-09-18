
import React from 'react';

export const About: React.FC = () => {
  return (
    <section id="about" className="py-20 lg:py-24">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Enhanced Text Content */}
            <div className="space-y-8 reveal-left">
              <div className="space-y-4">
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight">
                  About Me
                </h2>
                <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full"></div>
              </div>

              <div className="space-y-6 text-lg text-muted-foreground leading-relaxed">
                <p>
                  Tech enthusiast skilled in Python, AI, and full-stack development. 
                  Focused on applying machine learning and data analysis to solve 
                  real-world problems.
                </p>
                
                <p>
                  Currently pursuing B.Tech in Computer Science & Engineering (AI & ML) 
                  at VIT-AP University with a CGPA of 8.61, expected to graduate in 2025.
                </p>

                {/* Enhanced Grid */}
                <div className="grid grid-cols-2 gap-6 pt-6">
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground text-base">Location</h3>
                    <p className="text-sm">Vijayawada, AP, India</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground text-base">Education</h3>
                    <p className="text-sm">VIT-AP University (2025)</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground text-base">Focus Areas</h3>
                    <p className="text-sm">AI/ML, Full-Stack</p>
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-semibold text-foreground text-base">CGPA</h3>
                    <p className="text-sm">8.61 / 10.0</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Enhanced Visual Element */}
            <div className="reveal-right">
              <div className="relative">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-3xl transform rotate-2"></div>
                
                <div className="relative bg-card rounded-3xl p-8 border border-border/50 shadow-xl">
                  <div className="space-y-6">
                    <div className="text-center">
                      <div className="w-20 h-20 mx-auto rounded-full bg-gradient-to-br from-primary to-secondary p-1 mb-4">
                        <div className="w-full h-full rounded-full bg-background flex items-center justify-center text-2xl">
                          🤖
                        </div>
                      </div>
                      <h3 className="text-xl font-semibold">AI/ML Enthusiast</h3>
                      <p className="text-sm text-muted-foreground">Building intelligent solutions</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-center">
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-primary">2+</div>
                        <div className="text-sm text-muted-foreground">Years Experience</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-primary">5+</div>
                        <div className="text-sm text-muted-foreground">AI/ML Projects</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-primary">2M+</div>
                        <div className="text-sm text-muted-foreground">YouTube Views</div>
                      </div>
                      <div className="space-y-2">
                        <div className="text-2xl font-bold text-primary">B.Tech</div>
                        <div className="text-sm text-muted-foreground">CSE with AI & ML</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
