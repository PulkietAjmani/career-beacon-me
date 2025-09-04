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
                text="i'm based in toronto and kingston."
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
              <span>studying computer engineering at queen's university</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>seeking summer 2025 internships in software engineering</span>
            </li>
          </ul>
        </div>

        {/* Experience Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">Previously I...</h2>
          
          <ul className="space-y-3 text-lg">
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>was a software engineer intern at ericsson</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>was a data science intern at rogers corporation</span>
            </li>
          </ul>
        </div>

        {/* Projects Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold mb-6">A few projects I'm working on...</h2>
          
          <ul className="space-y-3 text-lg">
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>human activity recognition system - ML classifier with 100% accuracy</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>automated door sensor - real-time monitoring with react native</span>
            </li>
            <li className="flex items-start">
              <span className="text-green-400 mr-3">&gt;</span>
              <span>o-week admin software - process optimization for 800+ profiles</span>
            </li>
          </ul>
        </div>

        {/* Skills Section - Removed for simplicity */}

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
            want to hire me? or simply wanna chat? feel free to reach out by{" "}
            <a href="mailto:pulajmani@gmail.com" className="text-blue-300 hover:text-blue-200 underline">
              email
            </a>, or connect with me on{" "}
            <a href="https://linkedin.com/in/pulkietajmani" className="text-blue-300 hover:text-blue-200 underline">
              linkedin
            </a>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Index;