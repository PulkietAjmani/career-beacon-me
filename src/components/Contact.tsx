import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Github, Linkedin, MapPin, Send } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Contact = () => {
  return (
    <section id="contact" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-8 font-mono terminal-glow">
            <TypewriterText 
              text="> CONTACT.sh"
              speed={100}
              delay={500}
            />
          </h2>
          <p className="text-lg text-blue-300 mb-12 max-w-2xl mx-auto font-mono">
            <TypewriterText
              text="// Ready to establish connection and build innovative solutions..."
              speed={40}
              delay={1500}
              showCursor={false}
            />
          </p>
        </div>
        
        <div className="terminal-card animate-fade-in-delay max-w-2xl mx-auto">
          <div className="p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4 text-blue-400 font-mono">
                <Mail className="w-6 h-6" />
                <span className="text-lg">pulajmani@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-4 text-green-400 font-mono phosphor-text">
                <Phone className="w-6 h-6" />
                <span className="text-lg">(416) 432-7632</span>
              </div>
              <div className="flex justify-center gap-6 pt-4">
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
          </div>
        </div>
        
        <div className="mt-8 text-green-400 font-mono text-sm phosphor-text">
          <div>CONNECTION_STATUS: READY</div>
          <div>RESPONSE_TIME: &lt; 24h</div>
        </div>
      </div>
    </section>
  );
};

export default Contact;