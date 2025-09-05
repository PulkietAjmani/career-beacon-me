import TypewriterText from "./TypewriterText";

const About = () => {
  return (
    <section id="about" className="py-16 px-6 relative">
      <div className="max-w-4xl mx-auto">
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
          <div className="p-8 space-y-6">
            <div className="text-blue-300 text-lg leading-relaxed space-y-6 font-mono">
              <p>
                <TypewriterText
                  text="I'm Pulkiet, a Computer Engineering student at Queen's University with a strong passion for artificial intelligence, cloud computing, finance/crypto, and sports analytics. I'm driven by how scalable systems and intelligent models can transform raw data into real-world impact."
                  speed={20}
                  delay={2000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="I enjoy designing solutions that bring together cloud-native technologies, machine learning, and data-driven insights. Whether it's deploying models in the cloud, analyzing player performance through advanced sports metrics, or exploring the mechanics of financial systems, I'm always looking for ways to connect theory with practice."
                  speed={20}
                  delay={8000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="My projects often span full-stack development, distributed systems, and predictive analytics—fields where efficiency, intelligence, and creativity intersect. Sports analytics fuels my love for uncovering strategic insights from data, while cloud engineering allows me to build scalable, high-performance platforms that make those insights actionable."
                  speed={20}
                  delay={14000}
                  showCursor={false}
                />
              </p>

              <p>
                <TypewriterText
                  text="This site is a place where I showcase my projects, share ideas, and explore the technologies shaping the future. Feel free to dive in and reach out—I'm always open to connecting and collaborating."
                  speed={20}
                  delay={20000}
                  showCursor={true}
                />
              </p>
            </div>
            
            <div className="mt-8 p-4 bg-green-400/10 border border-green-400/30 rounded-lg">
              <p className="text-green-400 text-center font-mono phosphor-text">
                <TypewriterText
                  text="> status: studying + seeking internship opportunities"
                  speed={40}
                  delay={27000}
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