import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  return (
    <div id="hero" className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-sm sm:max-w-md md:max-w-2xl lg:max-w-4xl">
        <div className="animate-fade-in-slow">
          {/* Clean profile image */}
          <div className="mb-6 sm:mb-8 flex justify-center">
            <div className="w-20 h-20 sm:w-24 sm:h-24 md:w-32 md:h-32 rounded-lg overflow-hidden minimal-border">
              <img 
                src="/lovable-uploads/918125b9-031e-41cc-ab27-d2e21255ea0b.png" 
                alt="Pulkiet Ajmani - Computer Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Simple, clean heading */}
          <div className="space-y-3 sm:space-y-4 md:space-y-6 text-left w-full">
            <h1 className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-bold terminal-text break-words">
              Hey, I'm <span className="terminal-success">Pulkiet</span>!
            </h1>
            
            <div className="text-sm sm:text-base md:text-lg terminal-muted space-y-1 sm:space-y-2">
              <p className="break-words">I'm 20, based in <span className="terminal-accent">Toronto</span>.</p>
              <p className="break-words">I've been building things for <span className="terminal-accent">1825+ days</span>.</p>
            </div>
            
            <div className="text-xs sm:text-sm md:text-base terminal-text space-y-2 leading-relaxed">
              <div className="space-y-2">
                <h2 className="text-base sm:text-lg md:text-xl terminal-accent">I'm currently...</h2>
                <div className="space-y-1 ml-2 sm:ml-4">
                  <p className="break-words leading-tight sm:leading-normal">
                    <span className="terminal-success">{'>'}</span> Computer Engineering student specializing in <span className="terminal-accent">ML, AI, and Data Science</span>
                  </p>
                  <p className="break-words leading-tight sm:leading-normal">
                    <span className="terminal-success">{'>'}</span> Building next-generation software architectures
                  </p>
                  <p className="break-words leading-tight sm:leading-normal">
                    <span className="terminal-success">{'>'}</span> Working on machine learning algorithms and data processing pipelines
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