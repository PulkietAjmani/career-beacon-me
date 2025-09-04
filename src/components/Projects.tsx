import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import TypewriterText from "./TypewriterText";

const projects = [
  {
    title: "Human Activity Recognition System",
    duration: "Jan 2025 – Apr 2025", 
    role: "Machine Learning Engineer",
    location: "Kingston, ON",
    description: "Built and deployed a motion classification system using accelerometer data, achieving 100% test accuracy in detecting walking vs. jumping with a logistic regression model",
    technologies: ["Python", "PyQt5", "Pandas", "Scikit-learn", "Phyphox", "Machine Learning"],
    highlights: [
      "Engineered statistical features (RMS, skewness, kurtosis, variance) and applied noise reduction techniques (linear interpolation, moving averages) to preprocess time-series data collected via Phyphox",
      "Developed a Python-based desktop app using PyQt5, enabling user-driven activity predictions through custom CSV input and real-time data visualization"
    ]
  },
  {
    title: "Automated Door Sensor",
    duration: "Sept 2024 – Dec 2024",
    role: "Machine Learning Engineer", 
    location: "Kingston, ON",
    description: "Developed a real-time door monitoring app using React Native, C++, and Java, integrating Arduino with PIR sensors and Wi-Fi modules",
    technologies: ["React Native", "C++", "Java", "Arduino", "PIR Sensors", "Wi-Fi", "SQL"],
    highlights: [
      "Enabled alerts and reduced unauthorized entries by 40% through intelligent sensor integration",
      "Normalized SQL data models for sensor alerts, improving query performance and enabling real-time status tracking, with potential to prevent 100+ incidents annually"
    ]
  },
  {
    title: "Queen's O-Week Administration Software (ESSDEV)",
    duration: "Jan 2024 – Apr 2024",
    role: "Software Engineer, ML",
    location: "Kingston, ON",
    description: "Created an API to manage 800+ profiles and 15 admin users, automating FREC hiring and reducing scheduling errors by 93%",
    technologies: ["Power Automate", "VBA", "SQL", "REST API", "Process Automation"],
    highlights: [
      "Built a system using Power Automate, VBA, and SQL, improving process efficiency by 70% and cutting manual processing time by 60%",
      "Developed comprehensive user management and scheduling automation system"
    ]
  }
];

const Projects = () => {
  return (
    <section className="py-20 px-6 relative bg-black/5">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-slate-800 mb-6 font-playfair">
            <TypewriterText 
              text="Projects & Open Source Experience"
              speed={80}
              delay={500}
            />
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            <TypewriterText
              text="Innovative solutions combining machine learning, IoT, and full-stack development"
              speed={40}
              delay={2500}
              showCursor={false}
            />
          </p>
        </div>
        
        <div className="space-y-8">
          {projects.map((project, index) => (
            <Card key={index} className="neon-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                  <div className="flex-1">
                    <CardTitle className="text-2xl text-white mb-2">{project.title}</CardTitle>
                    <p className="text-purple-400 text-lg font-semibold mb-2">{project.role}</p>
                    <p className="text-gray-300 leading-relaxed mb-4">{project.description}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-purple-400/20 text-purple-400 border-purple-400/30 mb-2">
                      {project.duration}
                    </Badge>
                    <p className="text-gray-400 text-sm">{project.location}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <ul className="space-y-3">
                    {project.highlights.map((highlight, idx) => (
                      <li key={idx} className="text-gray-300 leading-relaxed flex items-start">
                        <span className="w-2 h-2 bg-purple-400 rounded-full mt-2 mr-3 flex-shrink-0 animate-glow-pulse"></span>
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  
                  <div className="flex flex-wrap gap-2 pt-4 border-t border-gray-700/50">
                    {project.technologies.map((tech, techIdx) => (
                      <Badge 
                        key={techIdx} 
                        variant="outline" 
                        className="bg-gray-800/50 text-cyan-400 border-cyan-400/30 hover:bg-cyan-400/10 transition-colors"
                      >
                        {tech}
                      </Badge>
                    ))}
                  </div>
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