import { Card, CardContent } from "@/components/ui/card";
import TypewriterText from "./TypewriterText";

const About = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-slate-800 mb-6 font-playfair">
            <TypewriterText 
              text="✨ About Me"
              speed={100}
              delay={500}
            />
          </h2>
        </div>
        
        <Card className="neon-card animate-fade-in-delay">
          <CardContent className="p-8 space-y-6">
            <div className="text-gray-300 text-lg leading-relaxed space-y-4">
              <p>
                <TypewriterText
                  text="Hi, I'm Pulkiet Ajmani — an engineering student passionate about data science, artificial intelligence, and innovative technologies that drive real-world impact."
                  speed={30}
                  delay={2000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="I specialize in applying machine learning, automation, and analytics to solve complex problems. My recent projects include developing a Human Activity Motion Detection System with Python and PyQt, and creating an NFL analytics model in R to evaluate quarterback performance using advanced statistical methods."
                  speed={25}
                  delay={4500}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="I have hands-on experience with cloud-native platforms, automation frameworks, and AI-driven tools, and I'm always looking for ways to combine technical rigor with creativity to deliver scalable solutions."
                  speed={25}
                  delay={7500}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="Currently, I'm continuing my studies while actively seeking internship opportunities where I can contribute to data-driven innovation, AI applications, and intelligent systems development."
                  speed={25}
                  delay={10000}
                  showCursor={false}
                />
              </p>
              
              <p>
                <TypewriterText
                  text="Outside of academics, I enjoy exploring sports analytics, financial modeling, and emerging AI trends — always looking for new ways to connect data, technology, and innovation."
                  speed={25}
                  delay={12500}
                  showCursor={true}
                />
              </p>
            </div>
            
            <div className="mt-8 p-4 bg-cyan-400/10 border border-cyan-400/20 rounded-lg">
              <p className="text-cyan-400 text-center font-medium">
                <TypewriterText
                  text="🚀 Actively seeking internship opportunities in AI, Data Science, and Software Engineering"
                  speed={40}
                  delay={15000}
                />
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default About;