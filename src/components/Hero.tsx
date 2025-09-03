import { Button } from "@/components/ui/button";
import { Mail, Phone, Github, Linkedin } from "lucide-react";

const Hero = () => {
  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 bg-gradient-primary opacity-90"></div>
      <div className="absolute inset-0 bg-[url('data:image/svg+xml,%3Csvg%20width%3D%2260%22%20height%3D%2260%22%20viewBox%3D%220%200%2060%2060%22%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%3E%3Cg%20fill%3D%22none%22%20fill-rule%3D%22evenodd%22%3E%3Cg%20fill%3D%22%23ffffff%22%20fill-opacity%3D%220.05%22%3E%3Ccircle%20cx%3D%2230%22%20cy%3D%2230%22%20r%3D%222%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E')] animate-float"></div>
      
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
          
          <h1 className="text-6xl md:text-8xl font-bold text-white mb-6 tracking-tight font-orbitron">
            Pulkiet <span className="text-gradient bg-clip-text text-transparent bg-gradient-to-r from-accent-bright to-purple-300">Ajmani</span>
          </h1>
          <p className="text-xl md:text-2xl text-white/80 mb-8 font-light font-orbitron">
            Enthusiastic AI & ML Hardware Engineering Student
          </p>
          <p className="text-lg text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed">
            Pioneering next-generation intelligent systems through cutting-edge machine learning, neural architecture design, and advanced hardware acceleration. Passionate about revolutionizing AI compute infrastructure and big data analytics pipelines.
          </p>
        </div>
        
        <div className="animate-fade-in-delay flex flex-wrap justify-center gap-4 mb-12">
          <Button variant="outline" size="lg" className="glass-card hover:scale-105 transition-all duration-300">
            <Mail className="w-5 h-5 mr-2" />
            pulajmani@gmail.com
          </Button>
          <Button variant="outline" size="lg" className="glass-card hover:scale-105 transition-all duration-300">
            <Phone className="w-5 h-5 mr-2" />
            (416) 432-7632
          </Button>
        </div>
        
        <div className="animate-fade-in-delay-2 flex justify-center gap-6">
          <Button size="lg" className="bg-white/10 hover:bg-white/20 border-white/20 hover:scale-105 transition-all duration-300">
            <Github className="w-5 h-5 mr-2" />
            PulkietAjmani
          </Button>
          <Button size="lg" className="bg-accent-bright hover:bg-accent-bright/90 hover:scale-105 transition-all duration-300">
            <Linkedin className="w-5 h-5 mr-2" />
            Connect
          </Button>
        </div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-accent-bright/20 rounded-full blur-xl animate-float-slow"></div>
      <div className="absolute bottom-20 right-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-float-reverse"></div>
    </section>
  );
};

export default Hero;