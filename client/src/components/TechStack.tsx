import { motion } from "framer-motion";
import { Database, Layout, Smartphone, Globe, Cpu, Code, Cloud, Terminal, Palette, Box } from "lucide-react";

export default function TechStack() {
  const tools = [
    { icon: Layout, name: "React" },
    { icon: Globe, name: "Next.js" },
    { icon: Palette, name: "Tailwind" },
    { icon: Box, name: "Framer" },
    { icon: Code, name: "TypeScript" },
    { icon: Database, name: "PostgreSQL" },
    { icon: Terminal, name: "Node.js" },
    { icon: Cloud, name: "AWS" },
    { icon: Smartphone, name: "React Native" },
    { icon: Cpu, name: "Docker" },
  ];

  return (
    <section id="stack" className="py-32 relative overflow-hidden bg-background">
      <div className="container mx-auto px-6 text-center mb-16">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="font-display font-bold text-4xl md:text-5xl mb-4"
        >
          Tech Stack
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="text-muted-foreground max-w-lg mx-auto"
        >
          My preferred weapons of choice for building robust applications.
        </motion.p>
      </div>

      <div className="relative w-full overflow-hidden py-10">
        {/* Gradient Masks */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-background to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-background to-transparent z-10" />
        
        {/* Marquee Container */}
        <div className="flex gap-8 animate-infinite-scroll w-max hover:[animation-play-state:paused]">
          {[...tools, ...tools, ...tools].map((tool, index) => (
            <div 
              key={index}
              className="group flex items-center gap-3 px-8 py-4 rounded-2xl bg-white/5 border border-white/5 hover:border-primary/50 hover:bg-white/10 transition-all cursor-default"
            >
              <tool.icon className="w-6 h-6 text-muted-foreground group-hover:text-primary transition-colors" />
              <span className="font-display font-medium text-lg text-muted-foreground group-hover:text-white transition-colors">{tool.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
