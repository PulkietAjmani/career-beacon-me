import { Card, CardContent } from "@/components/ui/card";
import TypewriterText from "./TypewriterText";

const skillCategories = [
  {
    category: "Languages",
    skills: [
      { name: "Python", level: 95 },
      { name: "JavaScript/TypeScript", level: 90 },
      { name: "C/C++/C#", level: 88 },
      { name: "SQL", level: 85 },
      { name: "Java", level: 82 },
      { name: "R", level: 80 },
      { name: "VBA", level: 75 },
      { name: "HTML5/CSS", level: 90 },
      { name: "VHDL/Verilog", level: 70 },
      { name: "Bash", level: 75 }
    ]
  },
  {
    category: "Technologies & Frameworks",
    skills: [
      { name: "React", level: 92 },
      { name: "Node.js", level: 88 },
      { name: "pandas/NumPy", level: 95 },
      { name: "PyTorch/TensorFlow", level: 85 },
      { name: "MySQL/MongoDB", level: 82 },
      { name: "Docker/Kubernetes", level: 80 },
      { name: "Express/FastAPI", level: 85 },
      { name: "Redux/SKLearn", level: 78 },
      { name: "Bootstrap/Matplotlib", level: 75 }
    ]
  },
  {
    category: "Tools & Platforms",
    skills: [
      { name: "AWS Services", level: 85 },
      { name: "Azure", level: 78 },
      { name: "Power BI", level: 90 },
      { name: "Tableau", level: 88 },
      { name: "Git/GitHub", level: 92 },
      { name: "Hadoop", level: 75 },
      { name: "SolidWorks", level: 80 },
      { name: "Unity", level: 70 },
      { name: "Qt Creator", level: 75 },
      { name: "JetBrains Suite", level: 85 },
      { name: "Grafana/Jira", level: 72 }
    ]
  }
];

const Skills = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-5xl font-bold text-center text-slate-800 mb-16 font-playfair">
          <TypewriterText 
            text="Technical Skills"
            speed={100}
            delay={500}
          />
        </h2>
        
        <div className="space-y-12">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="animate-fade-in-delay">
              <h3 className="text-3xl font-bold text-cyan-400 mb-8 text-center font-orbitron text-neon">
                <TypewriterText 
                  text={category.category}
                  speed={60}
                  delay={1500 + categoryIndex * 1000}
                  showCursor={false}
                />
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.skills.map((skill, index) => (
                  <Card key={index} className="neon-card hover:scale-[1.02] transition-all duration-500 animate-glow-pulse">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-center mb-4">
                        <h4 className="text-lg font-semibold text-white">{skill.name}</h4>
                        <span className="text-sm text-cyan-400 font-medium">{skill.level}%</span>
                      </div>
                      
                      <div className="w-full bg-gray-800 rounded-full h-3 overflow-hidden border border-cyan-400/20">
                        <div 
                          className="h-full bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 rounded-full transition-all duration-1000 ease-out relative"
                          style={{ width: `${skill.level}%` }}
                        >
                          <div className="absolute inset-0 bg-gradient-to-r from-cyan-400 via-pink-400 to-purple-400 opacity-50 blur-sm"></div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;