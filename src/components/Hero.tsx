import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  return (
    <div id="hero" className="min-h-screen flex items-center justify-center px-8">
      <div className="max-w-4xl w-full">
        <div className="animate-fade-in-slow">
          {/* Clean profile image */}
          <div className="mb-12 flex justify-center">
            <div className="w-32 h-32 rounded-lg overflow-hidden minimal-border">
              <img 
                src="/lovable-uploads/918125b9-031e-41cc-ab27-d2e21255ea0b.png" 
                alt="Pulkiet Ajmani - Computer Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          {/* Simple, clean heading */}
          <div className="space-y-6 text-left max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-bold terminal-text">
              Hey, I'm <span className="terminal-success">Pulkiet</span>!
            </h1>
            
            <div className="text-lg terminal-muted space-y-2">
              <p>I'm 20, based in <span className="terminal-accent">Toronto</span>.</p>
              <p>I've been building things for <span className="terminal-accent">1825+ days</span>.</p>
            </div>
            
            <div className="text-base terminal-text space-y-3 leading-relaxed">
              <div className="space-y-2">
                <h2 className="text-xl terminal-accent">I'm currently...</h2>
                <div className="space-y-1 ml-4">
                  <p><span className="terminal-success">{'>'}</span> Computer Engineering student specializing in <span className="terminal-accent">ML, AI, and Data Science</span></p>
                  <p><span className="terminal-success">{'>'}</span> Building next-generation software architectures</p>
                  <p><span className="terminal-success">{'>'}</span> Working on machine learning algorithms and data processing pipelines</p>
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