import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  return (
    <div id="hero" className="min-h-screen flex items-center justify-center relative overflow-hidden computer-grid">
      {/* Computer terminal background */}
      <div className="absolute inset-0 bg-gradient-terminal"></div>
      
      {/* Scanning line effect */}
      <div className="absolute top-0 left-0 w-full h-px bg-blue-400/50 animate-scan-line"></div>
      
      {/* Grid overlay */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(10)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-px bg-gradient-to-b from-blue-400/30 to-transparent`}
            style={{
              left: `${i * 10}%`,
              height: '100%',
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-fade-in flex flex-col items-center">
          {/* Profile Image with terminal border */}
          <div className="mb-8 relative">
            <div className="w-48 h-48 rounded-lg overflow-hidden terminal-border shadow-2xl hover:scale-105 transition-transform duration-300">
              <img 
                src="/lovable-uploads/315ce1a0-ad8b-4f07-8ef0-734438617d82.png" 
                alt="Pulkiet Ajmani - Computer Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 bg-blue-400/10 rounded-lg blur-xl animate-terminal-glow"></div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-blue-400 mb-6 tracking-tight font-mono terminal-glow">
            <TypewriterText 
              text="> PULKIET " 
              speed={150} 
              className="text-blue-400"
              showCursor={false}
            />
            <span className="text-green-400 phosphor-text">
              <TypewriterText 
                text="AJMANI" 
                speed={150} 
                delay={1200}
                showCursor={false}
              />
            </span>
          </h1>
          <div className="text-xl md:text-2xl text-blue-300 mb-8 font-mono terminal-text">
            <TypewriterText 
              text="$ ./execute computer_engineer.sh --specialization=ML,AI,SOFTWARE"
              speed={60}
              delay={2800}
            />
          </div>
          <div className="text-lg text-blue-200 mb-12 max-w-2xl mx-auto leading-relaxed font-mono">
            <TypewriterText
              text="System initializing... Loading expertise in machine learning algorithms, data processing pipelines, and next-generation software architectures."
              speed={40}
              delay={5000}
              showCursor={false}
            />
          </div>
        </div>
        
        <div className="animate-fade-in-delay flex flex-wrap justify-center gap-4 mb-12">
          <Button variant="outline" size="lg" className="terminal-card hover:scale-105 transition-all duration-300 text-blue-400 border-blue-500/50 hover:bg-blue-500/10 font-mono">
            <Mail className="w-5 h-5 mr-2" />
            EMAIL_CONNECT
          </Button>
          <Button variant="outline" size="lg" className="terminal-card hover:scale-105 transition-all duration-300 text-green-400 border-green-500/50 hover:bg-green-500/10 font-mono">
            <Phone className="w-5 h-5 mr-2" />
            PHONE_LINK
          </Button>
        </div>
        
        <div className="animate-fade-in-delay-2 flex justify-center gap-6">
          <Button size="lg" className="bg-blue-600/80 hover:bg-blue-600 border-blue-400/50 hover:scale-105 transition-all duration-300 text-white font-mono terminal-border">
            <Github className="w-5 h-5 mr-2" />
            ./github
          </Button>
          <Button size="lg" className="bg-green-600/80 hover:bg-green-600 hover:scale-105 transition-all duration-300 text-white font-mono terminal-border">
            <Linkedin className="w-5 h-5 mr-2" />
            ./linkedin
          </Button>
        </div>
      </div>
      
      {/* Terminal status indicators */}
      <div className="absolute bottom-4 left-4 text-green-400 font-mono text-sm phosphor-text">
        <div>STATUS: ONLINE</div>
        <div>UPTIME: {new Date().toLocaleTimeString()}</div>
      </div>
      
      {/* System info */}
      <div className="absolute bottom-4 right-4 text-blue-400 font-mono text-sm terminal-text">
        <div>SYS: PORTFOLIO_v2.0</div>
        <div>USER: pulkiet@system</div>
      </div>
    </div>
  );
};

export default Hero;