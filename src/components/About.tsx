import TypewriterText from "./TypewriterText";

const About = () => {
  return (
    <section id="about" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl font-bold text-foreground mb-6">
            About Me
          </h2>
        </div>
        
        <div className="professional-card animate-fade-in-delay">
          <div className="p-8 space-y-6">
            <div className="text-foreground text-lg leading-relaxed space-y-6">
              <p>
                I'm based in Toronto, studying Computer Engineering with a passion for innovation and technology.
              </p>
              
              <p>
                My focus is on building intelligent systems using machine learning and data science, 
                creating solutions that make a meaningful impact.
              </p>
              
              <p>
                Currently seeking internship opportunities in AI, data science, and machine learning 
                where I can apply my skills and continue learning from industry professionals.
              </p>
            </div>
            
            <div className="mt-8 p-6 bg-primary/5 border border-primary/20 rounded-lg">
              <p className="text-primary text-center font-semibold">
                Open to internship opportunities in AI, ML, and Data Science
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;