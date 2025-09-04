import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden cyber-grid">
      {/* Futuristic animated background */}
      <div className="absolute inset-0 bg-gradient-primary"></div>
      <div className="absolute inset-0 bg-gradient-cyber opacity-80"></div>
      
      {/* Matrix rain effect */}
      <div className="absolute inset-0 opacity-10">
        {[...Array(20)].map((_, i) => (
          <div
            key={i}
            className={`absolute w-px bg-gradient-to-b from-cyan-400 to-transparent animate-matrix-rain`}
            style={{
              left: `${i * 5}%`,
              height: '100px',
              animationDelay: `${i * 0.5}s`,
              animationDuration: `${15 + i * 2}s`
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
        <div className="animate-fade-in flex flex-col items-center">
          {/* Profile Image */}
          <div className="mb-8 relative">
            <div className="w-48 h-48 rounded-full overflow-hidden border-4 border-accent-bright/50 shadow-2xl hover:scale-105 transition-transform duration-300">
              <img 
                src="/lovable-uploads/315ce1a0-ad8b-4f07-8ef0-734438617d82.png" 
                alt="Pulkiet Ajmani - AI/ML Hardware Engineering Student" 
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -inset-4 bg-accent-bright/20 rounded-full blur-xl animate-pulse"></div>
          </div>
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-orbitron animate-glow-pulse">
            <TypewriterText 
              text="Pulkiet " 
              speed={150} 
              className="text-white"
              showCursor={false}
            />
            <span className="text-gradient">
              <TypewriterText 
                text="Ajmani" 
                speed={150} 
                delay={1000}
                showCursor={false}
              />
            </span>
          </h1>
          <div className="text-xl md:text-2xl text-cyan-400 mb-8 font-light font-orbitron text-neon">
            <TypewriterText 
              text="Computer Engineering • Machine Learning • Software Development"
              speed={80}
              delay={2500}
            />
          </div>
          <div className="text-lg text-gray-300 mb-12 max-w-2xl mx-auto leading-relaxed">
            <TypewriterText
              text="Pioneering next-generation intelligent systems through cutting-edge machine learning, data science, and advanced software engineering. Building the future of AI-driven solutions."
              speed={30}
              delay={4000}
              showCursor={false}
            />
          </div>
        </div>
        
        <div className="animate-fade-in-delay flex flex-wrap justify-center gap-4 mb-12">
          <Button variant="outline" size="lg" className="neon-card hover:scale-105 transition-all duration-300 text-cyan-400 border-cyan-400/50 hover:bg-cyan-400/10">
            <Mail className="w-5 h-5 mr-2" />
            pulajmani@gmail.com
          </Button>
          <Button variant="outline" size="lg" className="neon-card hover:scale-105 transition-all duration-300 text-pink-400 border-pink-400/50 hover:bg-pink-400/10">
            <Phone className="w-5 h-5 mr-2" />
            (416) 432-7632
          </Button>
        </div>
        
        <div className="animate-fade-in-delay-2 flex justify-center gap-6">
          <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 border-cyan-400/50 hover:scale-105 transition-all duration-300 text-black font-semibold">
            <Github className="w-5 h-5 mr-2" />
            PulkietAjmani
          </Button>
          <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 hover:scale-105 transition-all duration-300 text-white font-semibold">
            <Linkedin className="w-5 h-5 mr-2" />
            Connect
          </Button>
        </div>
      </div>
      
      {/* Futuristic floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-cyan-400/20 rounded-full blur-xl animate-float-slow animate-glow-pulse"></div>
      <div className="absolute top-40 right-20 w-16 h-16 bg-pink-400/20 rounded-full blur-xl animate-float animate-glow-pulse"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-float-reverse animate-glow-pulse"></div>
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-green-400/20 rounded-full blur-xl animate-float-slow animate-glow-pulse"></div>
      
      {/* Cyber scan lines */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent animate-cyber-scan"></div>
        <div className="absolute top-3/4 left-0 w-full h-px bg-gradient-to-r from-transparent via-pink-400/50 to-transparent animate-cyber-scan" style={{animationDelay: '1.5s'}}></div>
      </div>
    </section>
  );
};

export default Hero;