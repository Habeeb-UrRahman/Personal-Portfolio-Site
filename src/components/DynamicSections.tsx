import React from 'react';
import { GitHubStats } from './GitHubStats';
import { GitHubLanguageAnalytics } from './GitHubLanguageAnalytics';
import { CodingHeatmap } from './CodingHeatmap';

export const DynamicSections: React.FC = () => {
  return (
    <section id="dynamic-features" className="py-16 lg:py-20 relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-primary/3 via-transparent to-secondary/3"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-8 reveal-up">
            <h2 className="text-xl sm:text-2xl font-semibold tracking-tight mb-2 text-foreground">
              GitHub Activity
            </h2>
            <p className="text-xs text-muted-foreground">
              Live coding stats
            </p>
          </div>

          <div className="reveal-up">
            <GitHubStats />
          </div>
        </div>
      </div>
    </section>
  );
};