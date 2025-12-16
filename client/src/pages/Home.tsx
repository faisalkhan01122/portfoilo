import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import ProjectCard from "@/components/ProjectCard";
import About from "@/components/About";
import Contact from "@/components/Contact";
import project1 from "@assets/generated_images/minimalist_laptop_website_mockup.png";
import project2 from "@assets/generated_images/mobile_app_interface_mockup.png";

export default function Home() {
  const projects = [
    {
      title: "Fintech Dashboard",
      category: "UI/UX Design & Development",
      image: project1
    },
    {
      title: "Health Tracker App",
      category: "Mobile Application",
      image: project2
    },
    {
      title: "E-Commerce Platform",
      category: "Full Stack Development",
      image: project1 // Reusing for demo
    },
    {
      title: "Architecture Portfolio",
      category: "Web Design",
      image: project2 // Reusing for demo
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-white">
      <Navigation />
      
      <main>
        <Hero />
        
        <section id="work" className="py-24 container mx-auto px-6">
          <div className="flex justify-between items-end mb-16 border-b border-border pb-6">
            <h2 className="font-display font-bold text-5xl md:text-7xl">Selected<br/>Works</h2>
            <p className="text-muted-foreground hidden md:block text-xl">2023 — 2025</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-x-12 gap-y-16">
            {projects.map((project, index) => (
              <ProjectCard 
                key={index}
                index={index}
                {...project}
              />
            ))}
          </div>
        </section>

        <About />
        <Contact />
      </main>

      <footer className="bg-foreground text-background py-8 border-t border-white/10">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
          <p>© 2025 Portfolio. All rights reserved.</p>
          <div className="flex gap-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">Twitter</a>
            <a href="#" className="hover:text-white transition-colors">LinkedIn</a>
            <a href="#" className="hover:text-white transition-colors">GitHub</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
