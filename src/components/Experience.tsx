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
      "Engineered an employee document automation platform with Python standardizing 300+ customer configuration documents, reducing manual rework by 95% and improving delivery speed by 10%",
      "Streamlined Ericsson PCC production on core networks, by contributing to deployment workflows using Kubernetes and Docker containerization, reducing rollout time by 30% and strengthening service availability across operator environments",
      "Reduced production defects by spearheading regression, load, and feature validation test cases, supporting end-to-end software verification with Jenkins pipelines and Helm-based cloud infrastructure",
      "Designed interactive Power BI dashboards that automated 90% of fiscal reporting tasks, enabling PMO teams to track budgets, KPIs, and status updates with real-time accuracy"
    ]
  },
  {
    title: "Data Science Intern",
    company: "Rogers Corporation under Blue Jays Care",
    duration: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    highlights: [
      "Analyzed large data sets using SQL to uncover insights that enhanced participant experience in Blue Jays Care Camps, resulting in a 15% increase in positive feedback from campers and their families",
      "Engineered Tableau dashboards to visualize key performance metrics for camps, delivering decision-making processes and 20% increase in resource allocation efficiency",
      "Managed 350+ unstructured customer feedback by using AWS libraries, translating and automating data findings to actionable insights and strategies"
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
      "Responsible for developing the codebase for real-time software, focusing on robot navigation and sensor integration",
      "Engineered software solutions with Rust, C++ and Python, incorporating machine learning libraries (OpenCV) for object detection",
      "Improved autonomous robot functionality by incorporating sophisticated algorithms, computer vision techniques, and control frameworks, resulting in enhanced navigation and overall responsiveness of robotic systems"
    ]
  },
  {
    title: "Power Systems Lead Engineer",
    company: "Queen's Hyperloop Design Team",
    duration: "Sept 2023 – Apr 2024",
    location: "Kingston, ON",
    highlights: [
      "Developed control algorithms to regulate speed, acceleration, braking, and stability for an Hyperloop pod, improving system efficiency by 20%",
      "Utilized Python and MATLAB to implement control algorithms, while employing SolidWorks, Flow Simulation, and ANSYS for pod dynamics design and simulation"
    ]
  }
];

const Experience = () => {
  return (
    <section id="experience" className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> EXPERIENCE.log"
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
              <div className="p-6">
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
          <h3 className="text-4xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> EXTRACURRICULAR.log"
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
              <div className="p-6">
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