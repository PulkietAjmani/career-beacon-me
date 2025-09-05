import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    title: "Software & DevOps Engineer Intern",
    company: "Ericsson Inc",
    duration: "May 2025 – Aug 2025",
    location: "Toronto, ON",
    highlights: [
      "built employee document automation platform with python, deployed kubernetes/docker workflows, created power bi dashboards"
    ]
  },
  {
    title: "Data Science Intern",
    company: "Rogers Corporation under Blue Jays Care",
    duration: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    highlights: [
      "analyzed datasets with sql, built tableau dashboards, processed customer feedback using aws automation"
    ]
  }
];

const extracurricularExperiences = [
  {
    title: "Software Engineer",
    company: "Queen's Vex U Robotics Team",
    duration: "Sept 2024 – Apr 2025",
    location: "Kingston, ON",
    highlights: [
      "built real-time robot navigation software in rust, c++, python"
    ]
  },
  {
    title: "Power Systems Lead Engineer",
    company: "Queen's Hyperloop Design Team",
    duration: "Sept 2023 – Apr 2024",
    location: "Kingston, ON",
    highlights: [
      "built hyperloop pod control algorithms using python/matlab"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Professional Experience
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Building experience through internships and engineering leadership roles
          </p>
        </div>
        
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <div key={index} className="professional-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl text-foreground mb-2 font-semibold">{exp.title}</h3>
                    <p className="text-primary text-lg font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded text-sm mb-2">
                      {exp.duration}
                    </div>
                    <p className="text-muted-foreground text-sm">{exp.location}</p>
                  </div>
                </div>
                
                <div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-muted-foreground leading-relaxed flex items-start">
                        <span className="text-primary mr-3 flex-shrink-0">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mb-12">
          <h3 className="text-3xl font-bold text-foreground mb-6">
            Leadership & Engineering Teams
          </h3>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Contributing to innovative projects through extracurricular engineering teams
          </p>
        </div>

        <div className="space-y-8">
          {extracurricularExperiences.map((exp, index) => (
            <div key={index} className="professional-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl text-foreground mb-2 font-semibold">{exp.title}</h3>
                    <p className="text-primary text-lg font-medium">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded text-sm mb-2">
                      {exp.duration}
                    </div>
                    <p className="text-muted-foreground text-sm">{exp.location}</p>
                  </div>
                </div>
                
                <div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-muted-foreground leading-relaxed flex items-start">
                        <span className="text-primary mr-3 flex-shrink-0">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;