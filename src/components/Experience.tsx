
import React from 'react';

interface ExperienceItem {
  company: string;
  role: string;
  location: string;
  duration: string;
  description: string[];
  technologies: string[];
}

export const Experience: React.FC = () => {
  const experiences: ExperienceItem[] = [
    {
      company: "Larsen & Toubro Construction",
      role: "Software Intern",
      location: "Chennai, India",
      duration: "June 2024 – July 2024",
      description: [
        "Built Pronto Mitra, a machine learning dashboard to forecast document volumes and enhance resource planning.",
        "Designed a dynamic workload balancing system to reduce processing delays and automate document workflows.",
        "Applied and evaluated ML models (Random Forest, SVM); deployed the model with 95% accuracy."
      ],
      technologies: ["Python", "Machine Learning", "Random Forest", "SVM", "Dashboard Development"]
    },
    {
      company: "Intrain Tech",
      role: "Remote Intern",
      location: "Remote",
      duration: "October 2023 – November 2023",
      description: [
        "Developed a personalized product recommendation engine using machine learning, increasing user engagement.",
        "Performed advanced data preprocessing and feature engineering to improve model precision and relevance."
      ],
      technologies: ["Python", "Machine Learning", "Recommendation Systems", "Data Processing"]
    }
  ];

  return (
    <section id="experience" className="py-20 lg:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Experience
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Professional experience in software development and machine learning
            </p>
          </div>

          {/* Enhanced Timeline */}
          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-0.5 bg-border transform md:-translate-x-1/2"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={index}
                  className={`relative reveal-up flex items-center ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                  style={{ animationDelay: `${index * 150}ms` }}
                >
                  <div className="absolute left-6 md:left-1/2 w-4 h-4 bg-primary rounded-full transform md:-translate-x-1/2 z-10 border-4 border-background shadow-lg"></div>

                  <div className={`ml-16 md:ml-0 md:w-1/2 ${
                    index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                  }`}>
                    <div className="bg-card rounded-2xl p-8 border border-border/50 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105 group">
                      <div className="space-y-6">
                        {/* Enhanced Header */}
                        <div>
                          <h3 className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                            {exp.role}
                          </h3>
                          <p className="text-primary font-semibold text-lg">{exp.company}</p>
                          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between text-sm text-muted-foreground mt-2">
                            <span>📍 {exp.location}</span>
                            <span>📅 {exp.duration}</span>
                          </div>
                        </div>

                        {/* Enhanced Description */}
                        <ul className="space-y-2 text-base text-muted-foreground">
                          {exp.description.map((item, i) => (
                            <li key={i} className="flex items-start">
                              <span className="inline-block w-1.5 h-1.5 bg-primary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {item}
                            </li>
                          ))}
                        </ul>

                        {/* Enhanced Technologies */}
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech, i) => (
                            <span
                              key={i}
                              className="px-3 py-1 text-sm font-medium bg-primary/10 text-primary rounded-full"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
