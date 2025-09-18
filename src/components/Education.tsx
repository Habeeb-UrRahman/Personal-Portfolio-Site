
import React from 'react';

interface EducationItem {
  degree: string;
  institution: string;
  year: string;
  score: string;
  details?: string[];
}

export const Education: React.FC = () => {
  const education: EducationItem[] = [
    {
      degree: "B.Tech, Computer Science & Engineering (AI & ML)",
      institution: "VIT-AP University, Amaravati",
      year: "Expected 2025",
      score: "CGPA: 8.61",
      details: [
        "Specialization in Artificial Intelligence and Machine Learning",
        "Relevant coursework: Deep Learning, Computer Vision, NLP, Data Structures",
        "Active member of Technical clubs and societies"
      ]
    },
    {
      degree: "Higher Secondary (12th)",
      institution: "Narayana Junior College",
      year: "2021",
      score: "Score: 83.3%",
      details: [
        "Major: Mathematics, Physics, Chemistry",
        "Strong foundation in analytical and problem-solving skills"
      ]
    },
    {
      degree: "Secondary (10th)",
      institution: "Nalanda Vidya Niketan",
      year: "2019",
      score: "Score: 88%",
      details: [
        "All-round academic excellence",
        "Active participation in science exhibitions and competitions"
      ]
    }
  ];

  return (
    <section id="education" className="py-20 lg:py-24 bg-gradient-to-br from-muted/20 via-background to-muted/10">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto">
          {/* Enhanced Section Header */}
          <div className="text-center mb-16 reveal-up">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4 bg-gradient-to-r from-foreground to-primary bg-clip-text text-transparent">
              Education
            </h2>
            <div className="w-20 h-1 bg-gradient-to-r from-primary to-secondary rounded-full mx-auto mb-6"></div>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Academic journey focused on Computer Science and AI/ML
            </p>
          </div>

          {/* Enhanced Education Timeline */}
          <div className="space-y-8">
            {education.map((edu, index) => (
              <div
                key={index}
                className="reveal-up group"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="bg-card/80 backdrop-blur-sm rounded-2xl p-8 border border-border/60 shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-[1.02] hover:bg-card/90 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl"></div>
                  
                  <div className="relative z-10 grid md:grid-cols-4 gap-6">
                    {/* Enhanced Institution & Year */}
                    <div className="space-y-3">
                      <div className="text-sm font-medium text-primary bg-primary/10 rounded-full px-3 py-1.5 inline-block">
                        {edu.year}
                      </div>
                      <h3 className="font-semibold text-base text-foreground group-hover:text-primary transition-colors duration-300">
                        {edu.institution}
                      </h3>
                      <div className="text-sm font-medium bg-gradient-to-r from-primary to-secondary text-primary-foreground rounded-lg px-3 py-1.5 inline-block">
                        {edu.score}
                      </div>
                    </div>

                    {/* Enhanced Degree */}
                    <div className="md:col-span-3 space-y-4">
                      <h4 className="text-lg font-bold text-foreground group-hover:text-primary transition-colors duration-300">
                        {edu.degree}
                      </h4>
                      
                      {edu.details && (
                        <ul className="space-y-2">
                          {edu.details.map((detail, i) => (
                            <li key={i} className="flex items-start text-sm text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                              <span className="inline-block w-1.5 h-1.5 bg-gradient-to-r from-primary to-secondary rounded-full mt-2 mr-3 flex-shrink-0"></span>
                              {detail}
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
