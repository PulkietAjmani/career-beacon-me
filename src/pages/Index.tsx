import { Button } from "@/components/ui/button";
import { Mail, Github, Linkedin, Phone } from "lucide-react";
import TypewriterText from "@/components/TypewriterText";

const Index = () => {
  return (
    <div className="min-h-screen bg-black text-blue-400 font-mono">
      {/* Simple top navigation */}
      <nav className="flex justify-center gap-8 pt-8 pb-16">
        <Button variant="ghost" className="text-blue-400 hover:text-blue-300">
          CONTACT
        </Button>
        <Button variant="ghost" className="text-blue-400 hover:text-blue-300">
          LINKEDIN
        </Button>
        <Button variant="ghost" className="text-blue-400 hover:text-blue-300">
          GITHUB
        </Button>
      </nav>

      {/* Main content */}
      <div className="max-w-3xl mx-auto px-8 pb-16">
        {/* Hero Section */}
        <div className="mb-16">
          <h1 className="text-4xl font-bold mb-6">
            <TypewriterText 
              text="Hey, I'm Pulkiet!" 
              speed={100}
              className="text-blue-400"
            />
          </h1>
          
          <div className="space-y-4 text-lg leading-relaxed">
            <p>
              <TypewriterText 
                text="i'm based in toronto and studying computer engineering at queen's university."
                speed={50}
                delay={2000}
              />
            </p>
            
            <p>
              <TypewriterText 
                text="i've been building things for 6+ years."
                speed={50}
                delay={4000}
              />
            </p>
          </div>
        </div>

        {/* Current Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">
            <TypewriterText 
              text="I'm currently..."
              speed={80}
              delay={6000}
            />
          </h2>
          
          <ul className="space-y-3 text-lg">
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>studying computer engineering at queen's university with a focus on ML, AI, and software development</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>seeking internship opportunities for summer 2025 in software engineering and data science</span>
            </li>
          </ul>
        </div>

        {/* Experience Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Previously I...</h2>
          
          <ul className="space-y-3 text-lg">
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>was a software & devops engineer intern at ericsson, engineering automation platforms and reducing manual work by 95%</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>was a data science intern at rogers corporation, analyzing large datasets and creating tableau dashboards</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>led software engineering for queen's vex u robotics team, developing real-time navigation systems</span>
            </li>
          </ul>
        </div>

        {/* Projects Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">A few projects I've built...</h2>
          
          <ul className="space-y-3 text-lg">
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>human activity recognition system - walking vs running classifier with 100% test accuracy using python and machine learning</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>automated door sensor - real-time monitoring app with react native and arduino, reducing unauthorized entries by 40%</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>queen's o-week administration software - process optimization tool managing 800+ profiles and reducing errors by 93%</span>
            </li>
          </ul>
        </div>

        {/* Skills Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">What do I work with?</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold mb-3 text-green-400">Languages</h3>
              <p className="leading-relaxed">Python, JavaScript/TypeScript, C/C++, Java, SQL, R, HTML/CSS</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-3 text-green-400">Technologies</h3>
              <p className="leading-relaxed">React, Node.js, TensorFlow, PyTorch, Docker, Kubernetes, AWS, MongoDB</p>
            </div>
          </div>
        </div>

        {/* Contact Section */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold mb-6">What else do you want to know about me?</h2>
          
          <div className="bg-gray-900 border border-gray-700 rounded px-4 py-3 mb-6">
            <input 
              type="text" 
              placeholder="> Ask me anything"
              className="bg-transparent text-blue-400 w-full outline-none font-mono"
            />
          </div>
          
          <p className="text-sm mb-4">Type "?" for shortcuts</p>
          
          <p className="leading-relaxed mb-4">
            I'd love to hear from you! Want to hire me? or simply wanna chat? Feel free to reach out by{" "}
            <a href="mailto:pulajmani@gmail.com" className="text-blue-300 hover:text-blue-200 underline">
              email
            </a>, or connect with me on{" "}
            <a href="https://linkedin.com/in/pulkietajmani" className="text-blue-300 hover:text-blue-200 underline">
              linkedin
            </a>.
          </p>

          <div className="flex gap-4">
            <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
              <Mail className="w-4 h-4 mr-2" />
              email
            </Button>
            <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
              <Github className="w-4 h-4 mr-2" />
              github
            </Button>
            <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300">
              <Linkedin className="w-4 h-4 mr-2" />
              linkedin
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;