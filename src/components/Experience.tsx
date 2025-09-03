import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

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
    title: "Summer Intern (Blue Jays Care)",
    company: "Rogers Corporation",
    duration: "May 2024 – Aug 2024",
    location: "Toronto, ON",
    highlights: [
      "Analyzed large data sets using SQL to uncover insights that enhanced participant experience in Blue Jays Care Camps, resulting in a 15% increase in positive feedback from campers and their families",
      "Engineered Tableau dashboards to visualize key performance metrics for camps, delivering decision-making processes and 20% increase in resource allocation efficiency",
      "Managed 350+ unstructured customer feedback by using AWS libraries, translating and automating data findings to actionable insights and strategies"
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
    <section className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-primary-foreground mb-6 font-playfair">Experience</h2>
          <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
            A journey through diverse roles in data science, ML engineering and computing
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl text-slate-800 mb-2">{exp.title}</CardTitle>
                    <p className="text-accent-bright text-lg font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-accent-bright/20 text-accent-bright border-accent-bright/30 mb-2">
                      {exp.duration}
                    </Badge>
                    <p className="text-primary-foreground/60 text-sm">{exp.location}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-slate-700 leading-relaxed flex items-start">
                      <span className="w-2 h-2 bg-accent-bright rounded-full mt-2 mr-3 flex-shrink-0"></span>
                      {highlight}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;