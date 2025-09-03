import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Mail, Phone, Github, Linkedin, MapPin, Send } from "lucide-react";

const Contact = () => {
  return (
    <section className="py-20 px-6 relative bg-gradient-to-t from-primary/20 to-transparent">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-primary-foreground mb-6 font-playfair">Let's Connect</h2>
          <p className="text-xl text-primary-foreground/70 max-w-2xl mx-auto">
            Open to new opportunities and exciting collaborations
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8 animate-fade-in-delay">
            <Card className="glass-card hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center">
                  <Mail className="w-6 h-6 text-accent-bright mr-3" />
                  Email
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 text-lg">pulajmani@gmail.com</p>
              </CardContent>
            </Card>
            
            <Card className="glass-card hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center">
                  <Phone className="w-6 h-6 text-accent-bright mr-3" />
                  Phone
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 text-lg">(416) 432-7632</p>
              </CardContent>
            </Card>
            
            <Card className="glass-card hover:scale-105 transition-all duration-300">
              <CardHeader>
                <CardTitle className="text-2xl text-slate-800 flex items-center">
                  <MapPin className="w-6 h-6 text-accent-bright mr-3" />
                  Location
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-slate-700 text-lg">Kingston, ON / Toronto, ON</p>
              </CardContent>
            </Card>
            
            <div className="flex gap-4">
              <Button className="bg-white/10 hover:bg-white/20 border-white/20 flex-1">
                <Github className="w-5 h-5 mr-2" />
                GitHub
              </Button>
              <Button className="bg-accent-bright hover:bg-accent-bright/90 flex-1">
                <Linkedin className="w-5 h-5 mr-2" />
                LinkedIn
              </Button>
            </div>
          </div>
          
          {/* Contact Form */}
          <Card className="glass-card animate-fade-in-delay-2">
            <CardHeader>
              <CardTitle className="text-2xl text-slate-800">Send a Message</CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-slate-800 text-sm font-medium mb-2 block">Name</label>
                  <Input className="bg-white/5 border-white/20 text-slate-800 placeholder:text-slate-600" placeholder="Your Name" />
                </div>
                <div>
                  <label className="text-slate-800 text-sm font-medium mb-2 block">Email</label>
                  <Input className="bg-white/5 border-white/20 text-slate-800 placeholder:text-slate-600" placeholder="your@email.com" />
                </div>
              </div>
              
              <div>
                <label className="text-slate-800 text-sm font-medium mb-2 block">Subject</label>
                <Input className="bg-white/5 border-white/20 text-slate-800 placeholder:text-slate-600" placeholder="What's this about?" />
              </div>
              
              <div>
                <label className="text-slate-800 text-sm font-medium mb-2 block">Message</label>
                <Textarea 
                  className="bg-white/5 border-white/20 text-slate-800 placeholder:text-slate-600 min-h-32" 
                  placeholder="Tell me about your project or opportunity..."
                />
              </div>
              
              <Button className="w-full bg-accent-bright hover:bg-accent-bright/90 text-white font-semibold">
                <Send className="w-5 h-5 mr-2" />
                Send Message
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Contact;