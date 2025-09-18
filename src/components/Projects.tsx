
import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Github, ArrowRight, ExternalLink } from 'lucide-react';

interface Project {
  title: string;
  description: string;
  features: string[];
  technologies: string[];
  github?: string;
  demo?: string;
  category: string;
  achievements?: string[];
}

export const Projects: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  
  const projects: Project[] = [{
    title: "AuthnLens | Multimodal AI-Generated Content Detection System",
    description: "Unified detection platform integrating individually trained models to detect AI-generated images, videos, audio, and text.",
    features: ["Custom ELA + EfficientNetV2B0 CNN for tampered image detection (94% accuracy)", "MFCC + Conv2D CNN for speaker identification & fake audio detection (95% accuracy)", "MesoNet + TimeDistributed Xception + LSTM for temporal video analysis (85% accuracy, 40% reduced training time)", "Integrated AI text detection API", "Responsive web UI tying all components"],
    technologies: ["Python", "TensorFlow", "Keras", "EfficientNet", "LSTM", "React", "Flask"],
    github: "https://github.com/Habeeb-UrRahman/AuthnLens",
    demo: "https://authnlens.vercel.app/",
    category: "AI/ML",
    achievements: ["94% image detection accuracy", "95% audio detection accuracy", "40% reduced training time"]
  }, {
    title: "AudioXplore | Integrated Audio Analysis Toolkit",
    description: "Advanced audio processing suite combining speaker identification, AI audio detection, emotion recognition, and age-gender classification.",
    features: ["97% speaker identification accuracy", "95% fake audio detection accuracy", "88% gender/age prediction accuracy", "80% emotion detection accuracy", "MFCC-based feature extraction for all tasks"],
    technologies: ["Python", "TensorFlow", "MFCC", "Audio Processing", "Machine Learning"],
    github: "https://github.com/Habeeb-UrRahman/AudioXplore",
    category: "AI/ML",
    achievements: ["97% speaker identification", "95% fake audio detection", "Multi-task audio analysis"]
  }, {
    title: "Style Matcher & MedBuddy | Versatile CNN for Image Analysis",
    description: "ResNet50-based CNN with GlobalMaxPooling2D for domain-agnostic image feature extraction, applied in fashion and medical domains.",
    features: ["Style Matcher: 85% similarity accuracy in fashion recommendations", "MedBuddy: 83% accuracy detecting medical abnormalities from skin and ocular disease scans", "Domain-agnostic feature extraction", "Robust CNN architecture"],
    technologies: ["Python", "ResNet50", "TensorFlow", "Computer Vision", "Medical Imaging"],
    github: "https://github.com/Habeeb-UrRahman/Fashion-Recommendation-System",
    category: "Image Analysis",
    achievements: ["85% fashion similarity accuracy", "83% medical abnormality detection"]
  }, {
    title: "Razzaq Automotives | Business Website",
    description: "Fully functional business website for an automotive company, completely built using AI tools. Demonstrates expertise in leveraging cutting-edge AI technologies to create real-world solutions for businesses.",
    features: ["Complete business website with modern design", "Built entirely using AI assistance and tools", "Responsive and user-friendly interface", "Professional automotive industry presentation", "Real-world business application"],
    technologies: ["Python", "NextJS", "VITE", "Firebase", "Cursor", "Google Gemini"],
    demo: "https://www.razzaqautomotives.com",
    category: "AI-Powered Web Dev",
    achievements: ["Vibe Coded", "AI-Generated Business Solution", "Live Production Website"]
  }, {
    title: "MERN Stack E-commerce Platform",
    description: "Scalable full-stack application using MongoDB, Express.js, React.js, Node.js with real-time features and admin management.",
    features: ["Real-time product browsing", "User authentication and authorization", "Admin inventory management", "Shopping cart and checkout system", "Order tracking and management"],
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js", "JWT", "Stripe"],
    github: "https://github.com/Habeeb-UrRahman",
    category: "Web Dev",
    achievements: ["Full-stack implementation", "Real-time features", "Scalable architecture"]
  }];

  return (
    <section id="projects" className="py-20 lg:py-32 relative overflow-hidden">
      {/* Enhanced Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 via-transparent to-secondary/5"></div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(var(--primary),0.1)_0%,transparent_50%)]"></div>
      
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="max-w-7xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground via-primary to-secondary bg-clip-text text-transparent">
              Featured Projects
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6 animate-pulse"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Innovative solutions combining AI/ML & Web Development expertise with practical applications
            </p>
          </div>

          {/* Enhanced Projects Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <div
                key={project.title}
                className="group bg-card/80 backdrop-blur-sm rounded-2xl border border-border/50 overflow-hidden card-hover reveal-up"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                {/* Enhanced Project Image Placeholder */}
                <div className="aspect-video bg-gradient-to-br from-primary/20 via-primary/10 to-secondary/20 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/30 to-secondary/30 opacity-20"></div>
                  <div className="absolute inset-0 flex items-center justify-center text-4xl font-bold text-primary/40">
                    {project.title.split(' ')[0]}
                  </div>
                  <div className="absolute inset-0 bg-black/70 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center backdrop-blur-sm">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => setSelectedProject(project)}
                      className="transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 hover:scale-110"
                    >
                      View Details <ArrowRight className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                </div>

                {/* Enhanced Content */}
                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors line-clamp-2 mb-2">
                      {project.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-3 leading-relaxed">
                      {project.description}
                    </p>
                  </div>

                  {/* Enhanced Achievements */}
                  {project.achievements && (
                    <div className="space-y-2">
                      {project.achievements.slice(0, 2).map((achievement, i) => (
                        <div key={i} className="flex items-center text-xs text-primary/90 bg-primary/5 rounded-full px-3 py-1">
                          <span className="w-1.5 h-1.5 bg-primary rounded-full mr-2 animate-pulse"></span>
                          {achievement}
                        </div>
                      ))}
                    </div>
                  )}

                  {/* Enhanced Technologies */}
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.slice(0, 4).map((tech, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs font-medium bg-muted/80 text-muted-foreground rounded-lg hover:bg-primary/10 hover:text-primary transition-colors"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.length > 4 && (
                      <span className="px-2 py-1 text-xs font-medium bg-muted/80 text-muted-foreground rounded-lg">
                        +{project.technologies.length - 4}
                      </span>
                    )}
                  </div>

                  {/* Enhanced Links */}
                  <div className="flex gap-2 pt-2">
                    {project.github && (
                      <Button variant="outline" size="sm" asChild className="flex-1 hover:scale-105 transition-transform">
                        <a href={project.github} target="_blank" rel="noopener noreferrer">
                          <Github className="w-4 h-4 mr-2" />
                          Code
                        </a>
                      </Button>
                    )}
                    {project.demo && (
                      <Button size="sm" asChild className="flex-1 hover:scale-105 transition-transform">
                        <a href={project.demo} target="_blank" rel="noopener noreferrer">
                          <ExternalLink className="w-4 h-4 mr-2" />
                          Demo
                        </a>
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Enhanced Project Detail Modal */}
      {selectedProject && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="bg-card/95 backdrop-blur-sm rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto p-6 animate-scale-in border border-border/50 shadow-2xl glass"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex justify-between items-start">
                <h3 className="text-2xl font-bold text-foreground bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
                  {selectedProject.title}
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedProject(null)}
                  className="hover:bg-destructive/10 hover:text-destructive transition-colors"
                >
                  ✕
                </Button>
              </div>

              <p className="text-muted-foreground leading-relaxed">
                {selectedProject.description}
              </p>

              <div>
                <h4 className="font-semibold mb-3 text-primary">Key Features</h4>
                <ul className="space-y-2">
                  {selectedProject.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-muted-foreground">
                      <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold mb-3 text-primary">Technologies Used</h4>
                <div className="flex flex-wrap gap-2">
                  {selectedProject.technologies.map((tech, i) => (
                    <span
                      key={i}
                      className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full border border-primary/20"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {selectedProject.achievements && (
                <div>
                  <h4 className="font-semibold mb-3 text-primary">Key Achievements</h4>
                  <div className="grid sm:grid-cols-2 gap-4">
                    {selectedProject.achievements.map((achievement, i) => (
                      <div key={i} className="flex items-center text-sm text-primary bg-primary/5 rounded-lg p-3">
                        <span className="w-2 h-2 bg-primary rounded-full mr-3"></span>
                        {achievement}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <div className="flex gap-4 pt-4">
                {selectedProject.github && (
                  <Button asChild className="hover:scale-105 transition-transform">
                    <a href={selectedProject.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4 mr-2" />
                      View Code
                    </a>
                  </Button>
                )}
                {selectedProject.demo && (
                  <Button variant="outline" asChild className="hover:scale-105 transition-transform">
                    <a href={selectedProject.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </a>
                  </Button>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
