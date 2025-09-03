import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const skillCategories = [
  {
    category: "Programming Languages",
    skills: ["Python", "R", "JavaScript", "C/C++", "C#", "SQL", "Java", "VBA", "HTML5", "CSS", "VHDL"]
  },
  {
    category: "Technologies & Frameworks",
    skills: ["React", "Node.js", "pandas", "NumPy", "MySQL", ".NET", "MS Suite", "AWS", "Azure", "Power BI", "Hadoop", "SolidWorks", "MongoDB", "Docker", "Git", "Unity", "TensorFlow", "PyTorch", "Kubernetes", "Jira", "Jenkins", "JEC", "DevOps", "Microservices", "Power Automate", "Tableau"]
  },
  {
    category: "Core Computer Science",
    skills: ["Object Oriented Programming", "Data Structures & Algorithms", "Data Science", "Distributed Systems", "Computer Architecture", "Microprocessor Systems", "Operating Systems", "Computer Networks", "Database Management Systems", "Digital Systems"]
  }
];

const Skills = () => {
  return (
    <section className="py-20 px-6 relative bg-gradient-to-b from-transparent to-primary/10">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-primary-foreground mb-6 font-playfair">Technical Skills</h2>
          <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
            Comprehensive expertise across modern development technologies
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => (
            <Card key={index} className="glass-card hover:scale-105 transition-all duration-500 animate-fade-in-delay">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 text-center mb-4">
                  {category.category}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <Badge 
                      key={idx} 
                      className="bg-white/10 text-white border-white/20 hover:bg-accent-bright/20 hover:border-accent-bright/40 transition-all duration-300 cursor-default"
                    >
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;