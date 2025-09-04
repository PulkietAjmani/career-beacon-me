import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Github, Linkedin, FileText, Twitter } from "lucide-react";
import { AppSidebar } from "./components/AppSidebar";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full bg-black">
            <AppSidebar />
            <div className="flex-1 flex flex-col">
              <header className="h-12 flex items-center justify-between border-b border-blue-500/30 bg-black px-4">
                <div className="flex items-center">
                  <SidebarTrigger className="text-blue-400 hover:text-blue-300" />
                  <div className="ml-4 flex items-center space-x-2">
                    <span className="font-mono text-blue-400 text-sm">TERMINAL://</span>
                    <span className="font-mono text-green-400 text-sm">pulkiet_ajmani</span>
                    <span className="font-mono text-blue-300 text-sm animate-pulse">_</span>
                  </div>
                </div>
                
                <div className="flex items-center space-x-3">
                  <a 
                    href="https://github.com/PulkietAjmani" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 hover:scale-110 transition-all duration-200"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://www.linkedin.com/in/pulkiet-a-764b5b293/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-green-400 hover:text-green-300 hover:scale-110 transition-all duration-200"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://drive.google.com/uc?export=download&id=1n1nZLCGeQM-TTwFQ28p8k9biQZwNTZm4" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-purple-400 hover:text-purple-300 hover:scale-110 transition-all duration-200"
                  >
                    <FileText className="w-5 h-5" />
                  </a>
                  <a 
                    href="https://x.com/PulkietA" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-gray-300 hover:scale-110 transition-all duration-200"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                </div>
              </header>
              <main className="flex-1 bg-black">
                <Routes>
                  <Route path="/" element={<Index />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
