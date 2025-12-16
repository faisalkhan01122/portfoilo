import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import TechStack from "@/components/TechStack";
import Contact from "@/components/Contact";
import About from "@/components/About";
import project1 from "@assets/generated_images/sleek_dark_mode_dashboard_mockup.png";
import project2 from "@assets/generated_images/mobile_app_interface_mockup.png";
import medicalUi from "@assets/generated_images/medical_dashboard_ui.png";
import foodUi from "@assets/generated_images/food_delivery_app_ui.png";
import { motion } from "framer-motion";

export default function Home() {
  const projects = [
    {
      title: "E-Health Platform",
      description: "A medical platform showcasing disease information, treatment guidelines, and expert team profiles.",
      tags: ["React.js", "Tailwind CSS"],
      image: medicalUi,
      size: "large" as const
    },
    {
      title: "E-Market App",
      description: "Food delivery application with admin and restaurant panels for comprehensive order management.",
      tags: ["React.js", "Tailwind CSS"],
      image: foodUi,
      size: "tall" as const
    },
    {
      title: "World Staff System",
      description: "Recruitment website connecting students with Japan study consultants.",
      tags: ["React.js", "Bootstrap"],
      image: project1,
      size: "wide" as const
    },
    {
      title: "LightHouse Digital",
      description: "Company website featuring project showcases and team portfolios.",
      tags: ["React.js", "Tailwind CSS"],
      image: project2,
      size: "small" as const
    },
    {
      title: "E-Commerce Baazaar",
      description: "Scalable e-commerce platform with seller panels for product management.",
      tags: ["React.js", "Redux"],
      image: project1,
      size: "small" as const
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <Navigation />
      
      <main>
        <Hero />
        <About />
        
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
              <h3 className="font-display font-bold text-2xl mb-2">MFK.</h3>
              <p className="text-muted-foreground text-sm">Frontend Developer based in Dubai.</p>
            </div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="https://github.com/faisalkhan01122" className="hover:text-primary transition-colors">GitHub</a>
              <a href="mailto:faisalkh01122@gmail.com" className="hover:text-primary transition-colors">Email</a>
              <a href="#" className="hover:text-primary transition-colors">LinkedIn</a>
            </div>
          </div>
          <div className="mt-12 text-center text-xs text-white/20 font-mono">
            © 2025 Muhammad Faisal Khan. ALL RIGHTS RESERVED.
          </div>
        </div>
      </footer>
    </div>
  );
}
