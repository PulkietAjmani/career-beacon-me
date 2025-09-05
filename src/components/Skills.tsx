import TypewriterText from "./TypewriterText";

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            Technical Skills
          </h2>
        </div>
        
        <div className="professional-card animate-fade-in-delay">
          <div className="p-8 space-y-8">
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">Languages</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Python • R • JavaScript/TypeScript • C/C++/C# • SQL • Java • VBA • HTML5 • CSS • VHDL • Verilog • Bash
                </p>
              </div>
              
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">Frameworks & Libraries</h3>
                <p className="text-muted-foreground leading-relaxed">
                  React • Node.js • TensorFlow • PyTorch • pandas • NumPy • .NET • Bootstrap • SKLearn • Express • Matplotlib • Redux
                </p>
              </div>
              
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">Tools & Platforms</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Git • VSCode • AWS Services • Azure • Power BI • Tableau • Qt Creator • JetBrains Suite • Android Studio
                </p>
              </div>
              
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">Databases</h3>
                <p className="text-muted-foreground leading-relaxed">
                  MySQL • MongoDB • Firebase
                </p>
              </div>
              
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">DevOps</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Kubernetes • GCP • Docker • Jenkins • Splunk
                </p>
              </div>
              
              <div>
                <h3 className="text-primary font-semibold mb-4 text-lg">Currently Learning</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Machine Learning • Go • Prompt Engineering • System Design • Cloud Architecture • Full-Stack Development • Unity • Golf
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;