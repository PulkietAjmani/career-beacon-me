import TypewriterText from "./TypewriterText";

const Skills = () => {
  return (
    <section id="skills" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> SKILLS.json"
              speed={100}
              delay={500}
            />
          </h2>
        </div>
        
        <div className="terminal-card animate-fade-in-delay">
          <div className="p-8 space-y-6">
            <div className="space-y-6 font-mono text-blue-300">
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">Languages:</h3>
                <p className="leading-relaxed">
                  Python • R • JavaScript/TypeScript • C/C++/C# • SQL • Java • VBA • HTML5 • CSS • VHDL • Verilog • Bash
                </p>
              </div>
              
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">Frameworks & Libraries:</h3>
                <p className="leading-relaxed">
                  React • Node.js • TensorFlow • PyTorch • pandas • NumPy • .NET • Bootstrap • SKLearn • Express • Matplotlib • Redux
                </p>
              </div>
              
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">Tools & Platforms:</h3>
                <p className="leading-relaxed">
                  Git • VSCode • AWS Services • Azure • Power BI • Tableau • Qt Creator • JetBrains Suite • Android Studio
                </p>
              </div>
              
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">Databases:</h3>
                <p className="leading-relaxed">
                  MySQL • MongoDB • Firebase
                </p>
              </div>
              
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">DevOps:</h3>
                <p className="leading-relaxed">
                  Kubernetes • GCP • Docker • Jenkins • Splunk
                </p>
              </div>
              
              <div>
                <h3 className="text-green-400 font-bold mb-3 text-lg phosphor-text">Currently learning:</h3>
                <p className="leading-relaxed">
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