import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TypewriterText from "./TypewriterText";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  return (
    <section id="education" className="py-20 px-6 relative">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-blue-400 mb-6 font-mono terminal-glow">
            <TypewriterText 
              text="> EDUCATION.config"
              speed={100}
              delay={500}
            />
          </h2>
          <p className="text-lg text-blue-300 max-w-2xl mx-auto font-mono">
            <TypewriterText
              text="// Initializing Computer Engineering & Business modules..."
              speed={40}
              delay={1500}
              showCursor={false}
            />
          </p>
        </div>
        
        <div className="space-y-8">
        <div className="terminal-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
          <div className="p-6">
            <div className="flex items-center mb-4">
              <GraduationCap className="w-8 h-8 text-blue-400 mr-4 terminal-glow" />
              <div>
                <h3 className="text-2xl text-blue-400 mb-2 font-mono terminal-glow">Queen's University</h3>
                <p className="text-lg text-green-400 font-mono phosphor-text">Bachelor of Applied Science in Computer Engineering</p>
                <p className="text-md text-green-300 font-mono mt-1">Certificate in Business - Smith School of Business</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-6">
              <div className="bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded text-sm font-mono flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Sep 2023 – Apr 2027
              </div>
              <div className="bg-green-500/20 text-green-300 border border-green-500/30 px-3 py-1 rounded text-sm font-mono flex items-center">
                <MapPin className="w-4 h-4 mr-2" />
                Kingston, ON
              </div>
            </div>
            
            <div className="mt-6">
              <h4 className="text-blue-300 font-mono font-bold mb-4 text-lg">// Coursework:</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {[
                  "Object Oriented Programming",
                  "Data Structures & Algorithms", 
                  "Data Science",
                  "Distributed Systems",
                  "Computer Architecture",
                  "Microprocessor Systems",
                  "Operating Systems",
                  "Computer Networks",
                  "Database Management Systems",
                  "Digital Systems"
                ].map((course, index) => (
                  <div key={index} className="flex items-center text-blue-300 font-mono">
                    <span className="text-green-400 mr-3 font-mono">&gt;</span>
                    {course}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
        </div>
      </div>
    </section>
  );
};

export default Education;