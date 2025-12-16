import { motion } from "framer-motion";
import { ArrowDown } from "lucide-react";
import heroBg from "@assets/generated_images/abstract_geometric_swiss_style_background.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Abstract Background Image */}
      <div className="absolute inset-0 z-0 opacity-10 md:opacity-100 md:w-1/2 md:left-1/2 pointer-events-none">
        <div className="relative w-full h-full">
           <div className="absolute inset-0 bg-gradient-to-r from-background via-background/80 to-transparent z-10 md:bg-gradient-to-l" />
           <img 
            src={heroBg} 
            alt="Abstract Background" 
            className="w-full h-full object-cover grayscale mix-blend-multiply opacity-50"
           />
        </div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <h2 className="font-sans text-primary font-medium tracking-widest uppercase mb-4">
              Creative Developer & Designer
            </h2>
            <h1 className="font-display font-bold text-6xl md:text-8xl leading-[0.9] tracking-tighter mb-8">
              CRAFTING<br/>
              DIGITAL<br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-foreground to-foreground/50" style={{ WebkitTextStroke: "1px hsl(var(--foreground))" }}>EXPERIENCES</span>
            </h1>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="text-xl md:text-2xl text-muted-foreground max-w-xl leading-relaxed mb-12"
          >
            I build accessible, pixel-perfect, and performant web experiences that blend Swiss design principles with modern technology.
          </motion.p>

          <motion.div
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ duration: 0.8, delay: 0.4 }}
          >
            <button 
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="group flex items-center gap-4 text-lg font-medium hover:text-primary transition-colors cursor-pointer"
            >
              <span className="w-12 h-[2px] bg-foreground group-hover:bg-primary transition-colors"></span>
              VIEW SELECTED WORK
            </button>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-6 md:left-1/2 md:-translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-muted-foreground" />
      </motion.div>
    </section>
  );
}
