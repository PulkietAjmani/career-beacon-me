import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Github, Linkedin, MapPin, Send, FileText, X } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Contact = () => {
  return (
    <section id="contact" className="py-12 sm:py-16 md:py-20 px-2 sm:px-4 md:px-6 relative">
      <div className="max-w-full sm:max-w-3xl md:max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-8 font-mono terminal-glow">
            Let's Connect
          </h2>
          <p className="text-lg text-blue-300 mb-12 max-w-2xl mx-auto font-mono leading-relaxed">
            I love connecting with others who share an interest in innovation and data-driven ideas. Reach out anytime — I'd be happy to chat!
          </p>
        </div>
        
        <div className="animate-fade-in-delay mb-12">
          <a href="mailto:pulajmani@gmail.com" className="inline-block">
            <Button size="lg" className="bg-green-600 hover:bg-green-500 text-white font-mono px-8 py-3 rounded-lg hover:scale-105 transition-all duration-300">
              <Mail className="w-5 h-5 mr-3" />
              pulajmani@gmail.com
            </Button>
          </a>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 max-w-2xl mx-auto mb-12">
          <a href="https://github.com/PulkietAjmani" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-4 terminal-card hover:scale-105 transition-all duration-300">
            <Github className="w-8 h-8 text-blue-400 mb-2" />
            <span className="text-blue-300 font-mono text-sm">GitHub</span>
          </a>
          <a href="https://www.linkedin.com/in/pulkiet-a-764b5b293/" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-4 terminal-card hover:scale-105 transition-all duration-300">
            <Linkedin className="w-8 h-8 text-green-400 mb-2" />
            <span className="text-blue-300 font-mono text-sm">LinkedIn</span>
          </a>
          <a href="https://drive.google.com/file/d/1hkwzXpnDEgY4CfX-va58A6P7D1qbfg3b/view?usp=sharing" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-4 terminal-card hover:scale-105 transition-all duration-300">
            <FileText className="w-8 h-8 text-purple-400 mb-2" />
            <span className="text-blue-300 font-mono text-sm">Resume</span>
          </a>
          <a href="https://x.com/PulkietA" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center p-4 terminal-card hover:scale-105 transition-all duration-300">
            <X className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-blue-300 font-mono text-sm">X</span>
          </a>
          <a href="tel:+14164327632" className="flex flex-col items-center p-4 terminal-card hover:scale-105 transition-all duration-300">
            <Phone className="w-8 h-8 text-cyan-400 mb-2" />
            <span className="text-blue-300 font-mono text-sm">Phone</span>
          </a>
          <div className="flex flex-col items-center p-4 terminal-card">
            <div className="w-8 h-8 text-yellow-400 mb-2 flex items-center justify-center">
              <span className="text-2xl">📧</span>
            </div>
            <span className="text-blue-300 font-mono text-sm">Contact</span>
          </div>
        </div>
        
        <div className="text-blue-300 font-mono mb-8 leading-relaxed">
          <p>Grateful for your time in exploring my portfolio. I'm excited about future opportunities to connect, share ideas, and create meaningful impact together.</p>
        </div>
        
        <div className="text-green-400 font-mono text-2xl phosphor-text">
          :)
        </div>
      </div>
    </section>
  );
};

export default Contact;