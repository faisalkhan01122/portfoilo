import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import project1 from "@assets/generated_images/sleek_dark_mode_dashboard_mockup.png";
import project2 from "@assets/generated_images/mobile_app_interface_mockup.png";
import { motion } from "framer-motion";

export default function Home() {
  const projects = [
    {
      title: "Fintech Dashboard",
      description: "A comprehensive financial analytics platform with real-time data visualization and AI-driven insights.",
      tags: ["React", "D3.js", "Node.js"],
      image: project1,
      size: "large" as const
    },
    {
      title: "HealthConnect",
      description: "Mobile-first health tracking application focused on holistic well-being.",
      tags: ["React Native", "Firebase"],
      image: project2,
      size: "tall" as const
    },
    {
      title: "E-Commerce API",
      description: "Scalable backend infrastructure for high-volume retail platforms.",
      tags: ["Go", "PostgreSQL", "Redis"],
      image: project1,
      size: "wide" as const
    },
    {
      title: "Portfolio V1",
      description: "Previous iteration of personal portfolio using WebGL.",
      tags: ["Three.js", "WebGL"],
      image: project2,
      size: "small" as const
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <Navigation />
      
      <main>
        <Hero />
        
        <section id="projects" className="py-32 container mx-auto px-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6 border-b border-white/5 pb-8"
          >
            <div>
              <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">Selected Work</h2>
              <p className="text-muted-foreground text-lg max-w-xl">
                A curated selection of projects that demonstrate my passion for building exceptional digital experiences.
              </p>
            </div>
            <button className="hidden md:block text-primary font-mono hover:text-primary/80 transition-colors">
              view_all_projects() -&gt;
            </button>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[300px]">
            {projects.map((project, index) => (
              <ProjectCard 
                key={index}
                index={index}
                {...project}
              />
            ))}
          </div>
        </section>

        <TechStack />
        <Contact />
      </main>

      <footer className="bg-black py-12 border-t border-white/10">
        <div className="container mx-auto px-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-center md:text-left">
              <h3 className="font-display font-bold text-2xl mb-2">Dev.Portfolio</h3>
              <p className="text-muted-foreground text-sm">Built with React, Tailwind & Framer Motion.</p>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition-colors">GitHub</a>
              <a href="#" className="hover:text-primary transition-colors">Twitter</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
          <div className="mt-12 text-center text-xs text-white/20 font-mono">
            © 2025 ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
