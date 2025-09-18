
import React from 'react';
import { Button } from '@/components/ui/button';
import { ExternalLink, Youtube, Instagram } from 'lucide-react';

export const Connect: React.FC = () => {
  const platforms = [
    {
      name: "YouTube",
      handle: "Tech Brew TV",
      url: "https://www.youtube.com/@techbrewtv",
      description: "I create short, engaging content on emerging tech, AI tools, spatial computing, and future gadgets—simplifying the complex for everyone.",
      stats: "1.9K+ subscribers, 2M+ views",
      icon: Youtube,
      color: "hover:border-red-500/30 hover:bg-red-50/10 hover:shadow-red-500/20",
      buttonText: "Watch on YouTube",
      iconColor: "text-red-600"
    },
    {
      name: "Instagram",
      handle: "@_rahman.habeeb_",
      url: "https://www.instagram.com/_rahman.habeeb_",
      description: "Occasionally post about life, tech gear, and behind-the-scenes content.",
      icon: Instagram,
      color: "hover:border-pink-500/30 hover:bg-pink-50/10 hover:shadow-pink-500/20",
      buttonText: "Follow on Instagram",
      iconColor: "text-pink-600"
    }
  ];

  return (
    <section id="connect" className="py-20 lg:py-24 bg-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Let's Connect
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Creating & sharing tech insights across platforms
            </p>
          </div>

          {/* Enhanced Platforms Grid */}
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {platforms.map((platform, index) => {
              const IconComponent = platform.icon;
              return (
                <div
                  key={platform.name}
                  className={`bg-card rounded-2xl p-8 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 ${platform.color} reveal-up backdrop-blur-sm relative overflow-hidden group`}
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-primary/3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  
                  <div className="relative z-10 space-y-6">
                    {/* Enhanced Header */}
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl bg-card border border-border/30 shadow-md ${platform.iconColor} group-hover:scale-110 transition-transform duration-300`}>
                        <IconComponent className="w-8 h-8" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg text-foreground">{platform.name}</h3>
                        <p className="text-muted-foreground font-medium">{platform.handle}</p>
                      </div>
                    </div>

                    {/* Enhanced Description */}
                    <p className="text-muted-foreground leading-relaxed">
                      {platform.description}
                    </p>

                    {/* Stats */}
                    {platform.stats && (
                      <div className="text-sm text-primary font-semibold bg-primary/10 px-3 py-1.5 rounded-lg inline-block">
                        {platform.stats}
                      </div>
                    )}

                    {/* Enhanced CTA Button */}
                    <Button asChild size="default" variant="outline" className="w-full group-hover:border-primary/50 group-hover:bg-primary/5 transition-all duration-300 py-3">
                      <a 
                        href={platform.url} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center font-semibold"
                      >
                        {platform.buttonText}
                        <ExternalLink className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform duration-300" />
                      </a>
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
