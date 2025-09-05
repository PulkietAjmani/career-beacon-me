import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const Hero = () => {
  return (
    <div id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background to-muted/20">
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-fade-in flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="mb-12 relative">
            <div className="w-48 h-48 rounded-2xl overflow-hidden shadow-2xl hover:scale-105 transition-transform duration-300 border border-border">
              <img 
                src="/lovable-uploads/918125b9-031e-41cc-ab27-d2e21255ea0b.png" 
                alt="Pulkiet Ajmani - Computer Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold text-foreground mb-6 tracking-tight">
            Hey, I'm <span className="text-primary">Pulkiet</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-2xl">
            Computer Engineering Student specializing in Machine Learning & AI
          </p>
          
          <p className="text-lg text-muted-foreground mb-12 max-w-3xl leading-relaxed">
            Building intelligent systems and exploring the intersection of technology and innovation. 
            Currently seeking internship opportunities in AI, data science, and software engineering.
          </p>
        </div>
      </div>
      
    </div>
  );
};

export default Hero;