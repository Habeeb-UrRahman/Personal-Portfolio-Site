
import React from 'react';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { ExternalLink } from 'lucide-react';

interface Certification {
  title: string;
  issuer: string;
  link: string;
}

export const Skills: React.FC = () => {
  const technicalSkills = [
    "Python", "Java", "JavaScript", "HTML & CSS", "TensorFlow",
    "Docker", "Git & GitHub", "MERN Stack", "AI/ML", "Automation Tools"
  ];

  const softSkills = [
    "Problem Solving", "Technical Communication", "Adaptability",
    "Team Leadership", "Presentation Skills"
  ];

  const certifications: Certification[] = [
    {
      title: "MERN Full Stack",
      issuer: "Ethnus",
      link: "https://drive.google.com/file/d/1-AxXQmi62lWOfCUMnuFChKb9q4ju1k55/view?usp=sharing"
    },
    {
      title: "AWS Cloud Practitioner", 
      issuer: "Amazon Web Services",
      link: "https://cp.certmetrics.com/amazon/en/public/verify/credential/af21f0f84fe84ee8add0f7750545010f"
    }
  ];

  return (
    <section id="skills" className="py-20 lg:py-24 bg-muted/20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
              Skills & Certifications
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              A toolkit of technologies and strengths I bring to every project.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Enhanced Technical Skills */}
            <div className="reveal-left">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
                <span className="mr-3 text-2xl">🎯</span>
                Technical Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {technicalSkills.map((skill, index) => (
                  <Badge 
                    key={skill}
                    variant="secondary"
                    className="px-4 py-2 text-sm font-medium hover:bg-primary hover:text-primary-foreground transition-colors cursor-default shadow-md hover:shadow-lg"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Enhanced Soft Skills */}
            <div className="reveal-right">
              <h3 className="text-xl font-bold text-foreground mb-6 flex items-center">
                <span className="mr-3 text-2xl">💡</span>
                Soft Skills
              </h3>
              <div className="flex flex-wrap gap-3">
                {softSkills.map((skill, index) => (
                  <Badge 
                    key={skill}
                    variant="outline"
                    className="px-4 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors cursor-default shadow-md hover:shadow-lg"
                    style={{ animationDelay: `${index * 30}ms` }}
                  >
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          {/* Enhanced Certifications */}
          <div className="reveal-up">
            <h3 className="text-xl font-bold text-foreground mb-8 flex items-center justify-center">
              <span className="mr-3 text-2xl">🎓</span>
              Certifications
            </h3>
            <div className="grid md:grid-cols-2 gap-6">
              {certifications.map((cert, index) => (
                <Card 
                  key={cert.title}
                  className="hover:shadow-xl transition-all duration-300 hover:-translate-y-2 shadow-lg"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <CardHeader className="pb-3">
                    <CardTitle className="text-lg">{cert.title}</CardTitle>
                    <CardDescription className="text-muted-foreground">
                      {cert.issuer}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <a
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center text-primary hover:text-primary/80 font-medium text-sm transition-colors"
                    >
                      View Certificate
                      <ExternalLink className="ml-2 h-4 w-4" />
                    </a>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
