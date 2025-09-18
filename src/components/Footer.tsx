
import React from 'react';
import { Linkedin, Github, Youtube } from 'lucide-react';

export const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  
  const socialLinks = [{
    name: "LinkedIn",
    url: "https://linkedin.com/in/habeeb-urrahman",
    icon: Linkedin
  }, {
    name: "GitHub", 
    url: "https://github.com/Habeeb-UrRahman",
    icon: Github
  }, {
    name: "YouTube",
    url: "https://youtube.com/@techbrewtv",
    icon: Youtube
  }];

  return (
    <footer className="bg-card/50 border-t border-border/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="max-w-4xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-8 md:space-y-0">
            {/* Brand */}
            <div className="text-center md:text-left">
              <h3 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent mb-2">
                Habeeb Ur Rahman
              </h3>
              <div className="flex items-center justify-center md:justify-start space-x-2 text-sm text-muted-foreground">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span>Available for opportunities</span>
              </div>
            </div>

            {/* Social Links */}
            <div className="flex items-center space-x-4">
              {socialLinks.map((social, index) => {
                const IconComponent = social.icon;
                return (
                  <a
                    key={index}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group w-10 h-10 bg-muted/50 hover:bg-primary rounded-full flex items-center justify-center border border-border/50 hover:border-primary transition-all duration-300 hover:scale-110"
                    title={social.name}
                  >
                    <IconComponent className="w-4 h-4 text-muted-foreground group-hover:text-primary-foreground transition-colors duration-300" />
                  </a>
                );
              })}
            </div>

            {/* Contact */}
            <div className="text-center md:text-right text-sm text-muted-foreground">
              <div>rahman.habeeb@outlook.com</div>
              <div>India</div>
            </div>
          </div>

          {/* Bottom Section */}
          <div className="border-t border-border/30 mt-8 pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              © {currentYear} Habeeb Ur Rahman. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
