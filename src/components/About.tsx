import TypewriterText from "./TypewriterText";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> ABOUT_ME.exe"
              speed={100}
              delay={500}
            />
          </h2>
        </div>
        
        <div className="terminal-card animate-fade-in-delay">
          <div className="p-8 space-y-6">
            <div className="text-blue-300 text-lg leading-relaxed space-y-4 font-mono">
              <p>
                <TypewriterText
                  text="i'm based in kingston studying computer engineering at queen's university."
                  speed={30}
                  delay={2000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="i've been building things with ml, automation, and data for a while now."
                  speed={25}
                  delay={3500}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="currently seeking internships in ai, data science, and software engineering."
                  speed={25}
                  delay={5000}
                  showCursor={true}
                />
              </p>
            </div>
            
            <div className="mt-8 p-4 bg-green-400/10 border border-green-400/30 rounded-lg">
              <p className="text-green-400 text-center font-mono phosphor-text">
                <TypewriterText
                  text="> status: open to work"
                  speed={40}
                  delay={7000}
                />
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;