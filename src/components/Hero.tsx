import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  return (
    <div id="hero" className="min-h-screen flex items-center justify-center px-2 sm:px-4 md:px-6">
      <div className="w-full max-w-full sm:max-w-2xl md:max-w-4xl lg:max-w-6xl mx-auto">
        <div className="animate-fade-in-slow">
          {/* Clean profile image */}
          <div className="mb-6 sm:mb-8 flex justify-center">
            <div className="w-24 h-24 sm:w-32 sm:h-32 md:w-40 md:h-40 rounded-lg overflow-hidden minimal-border">
              <img 
                src="/lovable-uploads/918125b9-031e-41cc-ab27-d2e21255ea0b.png" 
                alt="Pulkiet Ajmani - Computer Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Simple, clean heading */}
          <div className="space-y-2 sm:space-y-3 md:space-y-4 text-left w-full">
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold terminal-text break-words">
              <TypewriterText 
                text="Hey, I'm " 
                speed={100} 
                className="terminal-text"
                showCursor={false}
              />
              <span className="terminal-success">
                <TypewriterText 
                  text="Pulkiet!" 
                  speed={100} 
                  delay={800}
                  showCursor={true}
                />
              </span>
            </h1>
            
            <div className="text-sm sm:text-base md:text-lg terminal-muted space-y-1 sm:space-y-2">
              <p className="break-words">
                <TypewriterText
                  text="I'm 20, based in Toronto."
                  speed={50}
                  delay={2000}
                  showCursor={false}
                />
              </p>
              <p className="break-words">
                <TypewriterText
                  text="I've been building things for 1825+ days."
                  speed={50}
                  delay={3500}
                  showCursor={false}
                />
              </p>
            </div>
            
            <div className="text-xs sm:text-sm md:text-base terminal-text space-y-2 leading-relaxed">
              <div className="space-y-2">
                <h2 className="text-base sm:text-lg md:text-xl terminal-accent">
                  <TypewriterText
                    text="I'm currently..."
                    speed={60}
                    delay={5000}
                    showCursor={false}
                  />
                </h2>
                <div className="space-y-1 ml-2 sm:ml-4">
                  <p className="break-words leading-tight sm:leading-normal">
                    <TypewriterText
                      text="> Computer Engineering student specializing in ML, AI, and Data Science"
                      speed={40}
                      delay={6500}
                      showCursor={false}
                    />
                  </p>
                  <p className="break-words leading-tight sm:leading-normal">
                    <TypewriterText
                      text="> Building next-generation software architectures"
                      speed={40}
                      delay={9000}
                      showCursor={false}
                    />
                  </p>
                  <p className="break-words leading-tight sm:leading-normal">
                    <TypewriterText
                      text="> Working on machine learning algorithms and data processing pipelines"
                      speed={40}
                      delay={11500}
                      showCursor={true}
                    />
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;