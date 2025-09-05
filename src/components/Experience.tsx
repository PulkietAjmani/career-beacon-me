import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TypewriterText from "./TypewriterText";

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
    <section id="experience" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6 relative">
      <div className="max-w-full sm:max-w-4xl md:max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> EXPERIENCE"
              speed={80}
              delay={500}
            />
          </h2>
          <p className="text-lg text-blue-300 max-w-2xl mx-auto font-mono">
            <TypewriterText
              text="// Loading professional experience modules..."
              speed={40}
              delay={2000}
              showCursor={false}
            />
          </p>
        </div>
        
        <div className="space-y-8 mb-16">
          {experiences.map((exp, index) => (
            <div key={index} className="terminal-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <div className="p-4 sm:p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl text-blue-400 mb-2 font-mono terminal-glow">{exp.title}</h3>
                    <p className="text-green-400 text-lg font-mono phosphor-text">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded text-sm font-mono mb-2">
                      {exp.duration}
                    </div>
                    <p className="text-blue-200 text-sm font-mono">{exp.location}</p>
                  </div>
                </div>
                
                <div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-blue-300 leading-relaxed flex items-start font-mono">
                        <span className="text-green-400 mr-3 flex-shrink-0 font-mono">&gt;</span>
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
          <h3 className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> EXTRACURRICULAR"
              speed={80}
              delay={1000}
            />
          </h3>
          <p className="text-lg text-blue-300 max-w-2xl mx-auto font-mono">
            <TypewriterText
              text="// Loading leadership and engineering team experience..."
              speed={40}
              delay={2500}
              showCursor={false}
            />
          </p>
        </div>

        <div className="space-y-8">
          {extracurricularExperiences.map((exp, index) => (
            <div key={index} className="terminal-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <div className="p-4 sm:p-6 space-y-4">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-4">
                  <div>
                    <h3 className="text-2xl text-green-400 mb-2 font-mono phosphor-text">{exp.title}</h3>
                    <p className="text-blue-400 text-lg font-mono terminal-glow">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <div className="bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded text-sm font-mono mb-2">
                      {exp.duration}
                    </div>
                    <p className="text-blue-200 text-sm font-mono">{exp.location}</p>
                  </div>
                </div>
                
                <div>
                  <ul className="space-y-3">
                    {exp.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-blue-300 leading-relaxed flex items-start font-mono">
                        <span className="text-green-400 mr-3 flex-shrink-0 font-mono">&gt;</span>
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