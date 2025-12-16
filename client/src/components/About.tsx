import { motion } from "framer-motion";

export default function About() {
  const skills = [
    "React / Next.js",
    "TypeScript",
    "Tailwind CSS",
    "Node.js",
    "UI/UX Design",
    "WebGL / Three.js"
  ];

  return (
    <section id="about" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="font-display font-bold text-5xl mb-8 leading-none">
              Philosophy<br/>
              <span className="text-muted-foreground">& Practice</span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <p className="text-xl leading-relaxed mb-8">
              I believe that great design is invisible. It’s about creating systems that just work, 
              removing friction, and delighting users through subtle details. My approach combines 
              technical precision with artistic direction.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              {skills.map((skill, i) => (
                <div key={i} className="flex items-center gap-2 border-b border-border py-2">
                  <span className="w-2 h-2 bg-primary rounded-full"></span>
                  <span className="font-medium">{skill}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
