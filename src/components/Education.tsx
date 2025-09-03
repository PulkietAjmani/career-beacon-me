import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { GraduationCap, Calendar, MapPin } from "lucide-react";

const Education = () => {
  return (
    <section className="py-20 px-6 relative bg-gradient-to-b from-primary/10 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-5xl font-bold text-white mb-6">Education</h2>
          <p className="text-xl text-white/70">
            Building expertise in Computer Engineering and Business fundamentals
          </p>
        </div>
        
        <div className="space-y-8">
          {/* Queen's University */}
          <Card className="glass-card hover:scale-105 transition-all duration-500 animate-fade-in-delay">
            <CardHeader>
              <div className="flex items-center mb-4">
                <GraduationCap className="w-8 h-8 text-accent-bright mr-4" />
                <div>
                  <CardTitle className="text-3xl text-white mb-2">Queen's University</CardTitle>
                  <p className="text-xl text-accent-bright font-semibold">Bachelor of Applied Science in Computer Engineering</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-6">
                <Badge className="bg-accent-bright/20 text-accent-bright border-accent-bright/30 flex items-center">
                  <Calendar className="w-4 h-4 mr-2" />
                  Sep 2023 – Apr 2027
                </Badge>
                <Badge className="bg-white/10 text-white border-white/20 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Kingston, ON
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="mb-6">
                <h4 className="text-white font-semibold mb-4 text-lg">Coursework:</h4>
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
                    <div key={index} className="flex items-center text-white/80">
                      <span className="w-2 h-2 bg-accent-bright rounded-full mr-3"></span>
                      {course}
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Smith School of Business */}
          <Card className="glass-card hover:scale-105 transition-all duration-500 animate-fade-in-delay-2">
            <CardHeader>
              <div className="flex items-center mb-4">
                <GraduationCap className="w-8 h-8 text-accent-bright mr-4" />
                <div>
                  <CardTitle className="text-3xl text-white mb-2">Smith School of Business</CardTitle>
                  <p className="text-xl text-accent-bright font-semibold">Certificate in Business</p>
                </div>
              </div>
              
              <div className="flex flex-wrap gap-4 mt-6">
                <Badge className="bg-white/10 text-white border-white/20 flex items-center">
                  <MapPin className="w-4 h-4 mr-2" />
                  Kingston, ON
                </Badge>
              </div>
            </CardHeader>
            
            <CardContent>
              <div className="p-4 bg-white/5 rounded-lg border border-white/10">
                <p className="text-white/70 text-sm leading-relaxed">
                  <span className="text-accent-bright font-semibold">Focus Areas:</span> Business fundamentals, 
                  strategic thinking, and entrepreneurship principles to complement technical engineering expertise.
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default Education;