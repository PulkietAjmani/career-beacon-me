import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const experiences = [
  {
    title: "Software & DevOps Engineer Intern",
    company: "Encases Inc",
    duration: "May 2025 - Aug 2025",
    location: "Toronto, ON",
    highlights: [
      "Engineered an employee management system with Python standardizing 300+ customer configuration documents",
      "Boosted network speed by 40% by automating PC production deployment workflows using Kubernetes and Docker",
      "Reduced production defects by spearheading regression, load, and feature validation test cases"
    ]
  },
  {
    title: "Software Engineer",
    company: "Queen's Vis U Robotics Team",
    duration: "Sept 2024 - Apr 2025",
    location: "Kingston, ON",
    highlights: [
      "Developed machine learning algorithms for real-time object detection and sensor integration",
      "Engineered software solutions with Rust, C++ and Python, incorporating machine learning libraries",
      "Improved autonomous robot functionality by incorporating sophisticated algorithms and control frameworks"
    ]
  },
  {
    title: "Summer Intern (Blue Jays Care)",
    company: "Rogers Corporation",
    duration: "May 2024 - Aug 2024",
    location: "Toronto, ON",
    highlights: [
      "Analyzed large data sets using SQL to uncover insights that enhanced participant experience, resulting in 15% increase",
      "Engineered Tableau dashboards to visualize key performance metrics for camps, delivering decision-making processes",
      "Developed 350+ unstructured customer feedback by using AWS libraries, translating and automating data findings"
    ]
  },
  {
    title: "Power Systems Lead Engineer",
    company: "Queen's Hyperloop Design Team",  
    duration: "Sept 2023 - Apr 2024",
    location: "Kingston, ON",
    highlights: [
      "Developed control algorithms to regulate speed, acceleration, braking, and stability for an Hyperloop pod",
      "Utilized Python and MATLAB to implement control algorithms, while employing SolidWorks, Flow Simulation, and ANSYS"
    ]
  }
];

const Experience = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-white mb-6">Experience</h2>
          <p className="text-xl text-white/70 max-w-2xl mx-auto">
            Building innovative solutions across diverse technology stacks
          </p>
        </div>
        
        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <Card key={index} className="glass-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
              <CardHeader>
                <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                  <div>
                    <CardTitle className="text-2xl text-white mb-2">{exp.title}</CardTitle>
                    <p className="text-accent-bright text-lg font-semibold">{exp.company}</p>
                  </div>
                  <div className="text-right">
                    <Badge className="bg-accent-bright/20 text-accent-bright border-accent-bright/30 mb-2">
                      {exp.duration}
                    </Badge>
                    <p className="text-white/60 text-sm">{exp.location}</p>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {exp.highlights.map((highlight, idx) => (
                    <li key={idx} className="text-white/80 leading-relaxed flex items-start">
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