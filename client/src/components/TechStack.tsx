import { motion } from "framer-motion";
import { Database, Layout, Smartphone, Globe, Cpu, Code } from "lucide-react";

export default function TechStack() {
  const stacks = [
    { icon: Layout, label: "Frontend", items: ["React", "Next.js", "Tailwind", "Framer Motion"] },
    { icon: Database, label: "Backend", items: ["Node.js", "PostgreSQL", "GraphQL", "Redis"] },
    { icon: Smartphone, label: "Mobile", items: ["React Native", "Expo", "iOS", "Android"] },
    { icon: Cpu, label: "Tools", items: ["Git", "Docker", "AWS", "Figma"] },
  ];

  return (
    <section id="stack" className="py-24 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="font-display font-bold text-4xl md:text-5xl mb-4">Tech Stack</h2>
          <p className="text-muted-foreground">The tools I use to build digital products.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stacks.map((stack, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="glass-card p-6 rounded-2xl hover:bg-white/5 group"
            >
              <div className="w-12 h-12 rounded-lg bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                <stack.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="font-display font-bold text-xl mb-4">{stack.label}</h3>
              <ul className="space-y-2">
                {stack.items.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-muted-foreground text-sm group-hover:text-foreground transition-colors">
                    <span className="w-1 h-1 rounded-full bg-primary/50"></span>
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
