import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Human Activity Recognition System",
    githubUrl: "https://github.com/PulkietAjmani/JumpPredictor",
    role: "Machine Learning Engineer",
    description: "motion classification system with 100% accuracy",
    technologies: ["Python", "PyQt5", "Scikit-learn", "Machine Learning"],
    highlights: [
      "built statistical features for time-series data, created desktop app for real-time predictions"
    ]
  },
  {
    title: "Automated Door Sensor",
    githubUrl: "https://github.com/PulkietAjmani/DoorWebApp",
    role: "Machine Learning Engineer", 
    description: "real-time door monitoring app with arduino sensors",
    technologies: ["React Native", "C++", "Arduino", "SQL"],
    highlights: [
      "integrated pir sensors with react native, built sql models for real-time alerts"
    ]
  },
  {
    title: "Queen's O-Week Administration Software",
    githubUrl: null,
    role: "Software Engineer",
    description: "o-week management api for 800+ profiles",
    technologies: ["Power Automate", "VBA", "SQL", "REST API"],
    highlights: [
      "automated user management and scheduling system improving efficiency by 70%"
    ]
  }
];

const Projects = () => {
  return (
    <section id="projects" className="py-20 px-6 relative bg-muted/20">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Featured Projects
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Innovative ML, IoT, and software solutions I've built
          </p>
        </div>
        
        <div className="space-y-8">
          {projects.map((project, index) => (
            <div key={index} className="professional-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4 mb-4">
                  <div className="flex-1">
                    {project.githubUrl ? (
                      <a 
                        href={project.githubUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="hover:text-primary transition-colors"
                      >
                        <h3 className="text-2xl text-foreground mb-2 font-semibold hover:underline cursor-pointer">
                          {project.title}
                        </h3>
                      </a>
                    ) : (
                      <h3 className="text-2xl text-foreground mb-2 font-semibold">
                        {project.title}
                      </h3>
                    )}
                    <p className="text-primary text-lg font-medium mb-2">{project.role}</p>
                    <p className="text-muted-foreground leading-relaxed mb-4">{project.description}</p>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-muted-foreground leading-relaxed flex items-start">
                        <span className="text-primary mr-3 flex-shrink-0">•</span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-border">
                    {project.technologies.map((tech, techIdx) => (
                      <div 
                        key={techIdx} 
                        className="bg-muted text-muted-foreground border border-border px-3 py-1 rounded text-sm hover:bg-muted/80 transition-colors"
                      >
                        {tech}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;