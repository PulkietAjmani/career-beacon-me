import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Github, Linkedin, MapPin, Send } from "lucide-react";
import TypewriterText from "./TypewriterText";

const Contact = () => {
  return (
    <section className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto text-center">
        <div className="animate-fade-in">
          <h2 className="text-5xl font-bold text-slate-800 mb-8 font-playfair">
            <TypewriterText 
              text="Let's Connect"
              speed={100}
              delay={500}
            />
          </h2>
          <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto">
            <TypewriterText
              text="Ready to build innovative solutions together? Let's discuss your next project."
              speed={40}
              delay={1500}
              showCursor={false}
            />
          </p>
        </div>
        
        <Card className="neon-card animate-fade-in-delay max-w-2xl mx-auto">
          <CardContent className="p-8">
            <div className="space-y-6">
              <div className="flex items-center justify-center gap-4 text-cyan-400">
                <Mail className="w-6 h-6" />
                <span className="text-lg font-medium">pulajmani@gmail.com</span>
              </div>
              <div className="flex items-center justify-center gap-4 text-pink-400">
                <Phone className="w-6 h-6" />
                <span className="text-lg font-medium">(416) 432-7632</span>
              </div>
              <div className="flex justify-center gap-6 pt-4">
                <Button size="lg" className="bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-black font-semibold">
                  <Github className="w-5 h-5 mr-2" />
                  GitHub
                </Button>
                <Button size="lg" className="bg-gradient-to-r from-pink-600 to-purple-600 hover:from-pink-500 hover:to-purple-500 text-white font-semibold">
                  <Linkedin className="w-5 h-5 mr-2" />
                  LinkedIn
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default Contact;