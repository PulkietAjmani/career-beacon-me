import TypewriterText from "./TypewriterText";

const About = () => {
  return (
    <section id="about" className="py-8 sm:py-12 md:py-16 px-2 sm:px-4 md:px-6 relative">
      <div className="max-w-full sm:max-w-3xl md:max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl font-bold text-blue-400 mb-4 font-mono terminal-glow">
            <TypewriterText 
              text="> ABOUT"
              speed={100}
              delay={500}
            />
          </h2>
        </div>
        
        <div className="terminal-card animate-fade-in-delay">
          <div className="p-4 sm:p-6 md:p-8 space-y-4 sm:space-y-6">
            <div className="text-blue-300 text-lg leading-relaxed space-y-6 font-mono">
              <p>
                <TypewriterText
                  text="I'm Pulkiet, a Computer Engineering student at Queen's University passionate about AI, cloud computing, and sports analytics. I love building scalable systems that transform data into real-world impact."
                  speed={20}
                  delay={2000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="My projects span full-stack development, machine learning, and data analytics. Whether it's deploying models in the cloud or analyzing sports performance, I'm always looking to connect theory with practice."
                  speed={20}
                  delay={6000}
                  showCursor={false}
                />
              </p>

              <p>
                <TypewriterText
                  text="Feel free to explore my work and reach out—I'm always open to connecting and collaborating on exciting projects."
                  speed={20}
                  delay={10000}
                  showCursor={true}
                />
              </p>
            </div>
            
            <div className="mt-8 p-4 bg-green-400/10 border border-green-400/30 rounded-lg">
              <p className="text-green-400 text-center font-mono phosphor-text">
                <TypewriterText
                  text="> status: studying + seeking internship opportunities"
                  speed={40}
                  delay={13000}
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