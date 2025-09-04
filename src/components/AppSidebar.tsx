import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Code, 
  FolderOpen, 
  Mail,
  Terminal,
  Monitor,
  Github,
  Linkedin,
  FileText,
  Twitter
} from "lucide-react";
import { NavLink, useLocation } from "react-router-dom";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";

const navigationItems = [
  { title: "About", href: "#about", icon: User },
  { title: "Education", href: "#education", icon: GraduationCap },
  { title: "Experience", href: "#experience", icon: Briefcase },
  { title: "Skills", href: "#skills", icon: Code },
  { title: "Projects", href: "#projects", icon: FolderOpen },
  { title: "Contact", href: "#contact", icon: Mail },
];

const socialItems = [
  { title: "GitHub", href: "https://github.com/PulkietAjmani", icon: Github, external: true },
  { title: "LinkedIn", href: "https://www.linkedin.com/in/pulkiet-a-764b5b293/", icon: Linkedin, external: true },
  { title: "Resume", href: "https://drive.google.com/uc?export=download&id=1n1nZLCGeQM-TTwFQ28p8k9biQZwNTZm4", icon: FileText, external: true },
  { title: "Twitter", href: "https://x.com/PulkietA", icon: Twitter, external: true },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const location = useLocation();
  const isCollapsed = state === "collapsed";

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleLinkClick = (item: any) => {
    if (item.external) {
      window.open(item.href, '_blank', 'noopener,noreferrer');
    } else {
      scrollToSection(item.href);
    }
  };

  return (
    <Sidebar
      className={`${isCollapsed ? "w-16" : "w-64"} bg-black border-r border-blue-500/30 transition-all duration-300`}
      collapsible="icon"
    >
      <SidebarContent className="bg-black">
        <div className="p-4 border-b border-blue-500/30">
          <div className="flex items-center space-x-2">
            <Monitor className="w-6 h-6 text-blue-400" />
            {!isCollapsed && (
              <div>
                <h2 className="font-mono text-blue-400 text-sm font-bold">SYSTEM</h2>
                <p className="font-mono text-blue-300 text-xs">v2.0.25</p>
              </div>
            )}
          </div>
        </div>

        <SidebarGroup>
          <SidebarGroupLabel className="text-blue-400 font-mono text-xs uppercase tracking-wider">
            {!isCollapsed ? "Navigation" : "NAV"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {navigationItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    onClick={() => handleLinkClick(item)}
                    className="hover:bg-blue-500/10 hover:text-blue-300 text-blue-400 font-mono cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    {!isCollapsed && <span className="text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <SidebarGroup>
          <SidebarGroupLabel className="text-green-400 font-mono text-xs uppercase tracking-wider">
            {!isCollapsed ? "Connect" : "SOC"}
          </SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {socialItems.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton 
                    onClick={() => handleLinkClick(item)}
                    className="hover:bg-green-500/10 hover:text-green-300 text-green-400 font-mono cursor-pointer"
                  >
                    <item.icon className="w-4 h-4" />
                    {!isCollapsed && <span className="text-sm">{item.title}</span>}
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>

        <div className="mt-auto p-4 border-t border-blue-500/30">
          <div className="flex items-center space-x-2">
            <Terminal className="w-4 h-4 text-green-400 animate-pulse" />
            {!isCollapsed && (
              <span className="font-mono text-xs text-green-400">ONLINE</span>
            )}
          </div>
        </div>
      </SidebarContent>
    </Sidebar>
  );
}