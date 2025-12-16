import { motion } from "framer-motion";
import { ArrowDown, Github, Twitter, Linkedin, Sparkles, Mail, FileText } from "lucide-react";
import heroBg from "@assets/generated_images/dark_abstract_gradient_background_with_grain.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center pt-20 overflow-hidden bg-background">
      {/* Grid Background */}
      <div className="absolute inset-0 z-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
      
      {/* Radial Gradient overlay */}
      <div className="absolute inset-0 z-0 bg-[radial-gradient(circle_at_center,transparent_0%,#000000_100%)]"></div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        
        {/* Availability Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8 backdrop-blur-sm hover:bg-white/10 transition-colors cursor-pointer"
        >
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
          </span>
          <span className="text-sm font-mono text-muted-foreground">Based in Dubai, Al Satwa</span>
        </motion.div>

        {/* Main Title */}
        <motion.h1 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-display font-bold text-5xl md:text-7xl lg:text-8xl tracking-tighter mb-8 leading-[1.1]"
        >
          <span className="block text-foreground text-4xl md:text-5xl lg:text-6xl mb-4 font-normal">Hello, I'm</span>
          <span className="block text-transparent bg-clip-text bg-gradient-to-r from-primary via-blue-400 to-cyan-300 animate-gradient-x">
            Muhammad Faisal Khan
          </span>
          <span className="block text-foreground text-3xl md:text-5xl lg:text-6xl mt-4 font-light text-muted-foreground">
            Frontend Developer
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed mb-12"
        >
          Passionate about creating user-friendly interfaces, optimizing performance, and building responsive web applications with React.js & Tailwind CSS.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button 
            onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 rounded-full bg-primary text-white font-bold hover:bg-primary/90 transition-all hover:scale-105 active:scale-95 shadow-[0_0_40px_-10px_rgba(59,130,246,0.5)] flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4" />
            View My Work
          </button>
          
          <div className="flex gap-2">
            <a href="https://github.com/faisalkhan01122" target="_blank" rel="noopener noreferrer" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110">
              <Github className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </a>
            <a href="mailto:faisalkh01122@gmail.com" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110">
              <Mail className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </a>
            <a href="#" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110">
              <FileText className="w-5 h-5 text-muted-foreground hover:text-foreground" />
            </a>
          </div>
        </motion.div>

      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce"
      >
        <ArrowDown className="text-white/20 w-6 h-6" />
      </motion.div>
    </section>
  );
}
