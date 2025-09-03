import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";

const projects = [
  {
    title: "Human Activity Recognition System",
    duration: "Jan 2025 – Apr 2025",
    role: "Machine Learning Engineer",
    location: "Kingston, ON",
    description: "Built and deployed a motion classification system using accelerometer data, achieving 100% test accuracy in detecting walking vs. jumping with a logistic regression model.",
    technologies: ["Machine Learning", "Python", "Accelerometer Data", "Logistic Regression", "PyQt5", "Data Preprocessing"],
    highlights: [
      "Built and deployed a motion classification system using accelerometer data, achieving 100% test accuracy in detecting walking vs. jumping with a logistic regression model",
      "Engineered statistical features (RMS, skewness, kurtosis, variance) and applied noise reduction techniques (linear interpolation, moving averages) to preprocess time-series data collected via Phyphox",
      "Developed a Python-based desktop app using PyQt5, enabling user-driven activity predictions through custom CSV input and real-time data visualization"
    ]
  },
  {
    title: "Automated Door Sensor",
    duration: "Sept 2024 – Dec 2024", 
    role: "Machine Learning Engineer",
    location: "Kingston, ON",
    description: "Developed a real-time door monitoring app using React Native, C++, and Java, integrating Arduino with PIR sensors and Wi-Fi modules.",
    technologies: ["React Native", "C++", "Java", "Arduino", "PIR Sensors", "Wi-Fi", "SQL", "Real-time Systems"],
    highlights: [
      "Developed a real-time door monitoring app using React Native, C++, and Java, integrating Arduino with PIR sensors and Wi-Fi modules to enable alerts and reduce unauthorized entries by 40%",
      "Normalized SQL data models for sensor alerts, improving query performance and enabling real-time status tracking, with potential to prevent 100+ incidents annually"
    ]
  },
  {
    title: "Queen's O-Week Administration Software (ESSDEV)",
    duration: "Jan 2024 – April 2024",
    role: "Software Engineer, ML",
    location: "Kingston, ON", 
    description: "Created an API to manage 800+ profiles and 15 admin users, automating FREC hiring and reducing scheduling errors by 93%.",
    technologies: ["API Development", "Power Automate", "VBA", "SQL", "Process Automation"],
    highlights: [
      "Created an API to manage 800+ profiles and 15 admin users, automating FREC hiring and reducing scheduling errors by 93%",
      "Built a system using Power Automate, VBA, and SQL, improving process efficiency by 70% and cutting manual processing time by 60%"
    ]
  }
];

const Projects = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-primary-foreground mb-6 font-playfair">Featured Projects</h2>
          <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
            Innovative solutions showcasing technical expertise and problem-solving skills
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <Card key={index} className="glass-card hover:scale-105 transition-all duration-500 animate-fade-in-delay group">
              <CardHeader>
                <div className="flex justify-between items-start mb-4">
                  <Badge className="bg-accent-bright/20 text-accent-bright border-accent-bright/30">
                    {project.duration}
                  </Badge>
                </div>
                <CardTitle className="text-2xl text-slate-800 mb-2 group-hover:text-accent-bright transition-colors">
                  {project.title}
                </CardTitle>
                <div className="mb-4">
                  <p className="text-lg text-accent-bright font-semibold">{project.role}</p>
                  <p className="text-sm text-primary-foreground/60">{project.location}</p>
                </div>
                <p className="text-slate-700 leading-relaxed mb-6">
                  {project.description}
                </p>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <h4 className="text-slate-800 font-semibold mb-3">Key Achievements:</h4>
                  <ul className="space-y-2">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-slate-700 text-sm leading-relaxed flex items-start">
                        <span className="w-1.5 h-1.5 bg-accent-bright rounded-full mt-2 mr-2 flex-shrink-0"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="mb-6">
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, idx) => (
                      <Badge 
                        key={idx} 
                        className="bg-white/5 text-white/80 border-white/10 text-xs"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
                </div>
                
                <div className="flex gap-3">
                  <Button size="sm" className="bg-white/10 hover:bg-white/20 border-white/20 flex-1">
                    <Github className="w-4 h-4 mr-2" />
                    Code
                  </Button>
                  <Button size="sm" className="bg-accent-bright hover:bg-accent-bright/90 flex-1">
                    <ExternalLink className="w-4 h-4 mr-2" />
                    Demo
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;