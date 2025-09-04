import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import TypewriterText from "./TypewriterText";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  return (
    <section className="py-20 px-6 relative bg-gradient-to-b from-primary/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-slate-800 mb-6 font-playfair">
            <TypewriterText 
              text="Education"
              speed={100}
              delay={500}
            />
          </h2>
          <p className="text-xl text-slate-600 max-w-2xl mx-auto">
            <TypewriterText
              text="Building foundation in Computer Engineering and Business fundamentals"
              speed={40}
              delay={1500}
              showCursor={false}
            />
          </p>
        </div>
        
        <div className="space-y-8">
        <Card className="neon-card hover:scale-[1.02] transition-all duration-500 animate-fade-in-delay">
          <CardHeader>
            <div className="flex items-center mb-4">
              <GraduationCap className="w-8 h-8 text-cyan-400 mr-4" />
              <div>
                <CardTitle className="text-2xl text-white mb-2">Queen's University</CardTitle>
                <p className="text-xl text-cyan-400 font-semibold">Bachelor of Applied Science in Computer Engineering</p>
                <p className="text-lg text-pink-400 font-medium mt-1">Certificate in Business - Smith School of Business</p>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-4 mt-6">
              <Badge className="bg-cyan-400/20 text-cyan-400 border-cyan-400/30 flex items-center">
                <Calendar className="w-4 h-4 mr-2" />
                Sep 2023 – Apr 2027
              </Badge>
                <Badge className="bg-pink-400/20 text-pink-400 border-pink-400/30 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Kingston, ON
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <h4 className="text-white font-bold mb-4 text-lg">Coursework:</h4>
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
                    <div key={index} className="flex items-center text-gray-300">
                      <span className="w-2 h-2 bg-cyan-400 rounded-full mr-3 animate-glow-pulse"></span>
                      {course}
                    </div>
                  ))}
                </div>
              </div>
          </CardContent>
        </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;