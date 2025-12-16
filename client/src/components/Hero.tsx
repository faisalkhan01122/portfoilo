import { motion } from "framer-motion";
import { ArrowDown, Github, Twitter, Linkedin, Terminal } from "lucide-react";
import heroBg from "@assets/generated_images/dark_abstract_gradient_background_with_grain.png";
import avatar from "@assets/generated_images/3d_abstract_developer_avatar.png";

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-background">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-20%] right-[-10%] w-[600px] h-[600px] bg-primary/20 rounded-full blur-[120px] animate-pulse" />
        <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-blue-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />
        <img 
          src={heroBg} 
          alt="Background" 
          className="w-full h-full object-cover opacity-20 mix-blend-overlay"
        />
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 mb-6 backdrop-blur-sm">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              <span className="text-sm font-mono text-muted-foreground">Available for hire</span>
            </div>
            
            <h1 className="font-display font-bold text-6xl md:text-8xl leading-[0.9] tracking-tighter mb-6 bg-clip-text text-transparent bg-gradient-to-r from-white via-white to-white/50">
              Building the<br />
              <span className="text-primary text-glow">Future</span> of<br />
              the Web.
            </h1>

            <p className="text-xl text-muted-foreground max-w-xl leading-relaxed mb-8 font-light">
              I'm a Frontend Engineer specializing in building exceptional digital experiences. 
              Currently focused on accessible, human-centered products.
            </p>

            <div className="flex flex-wrap gap-4">
              <button 
                onClick={() => document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })}
                className="px-8 py-4 rounded-full bg-white text-black font-bold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:scale-105 active:scale-95"
              >
                View Projects
              </button>
              <div className="flex gap-2">
                {[Github, Twitter, Linkedin].map((Icon, i) => (
                  <a key={i} href="#" className="p-4 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all hover:scale-110 group">
                    <Icon className="w-5 h-5 text-muted-foreground group-hover:text-white" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative w-full aspect-square max-w-md mx-auto">
              {/* Spinning Ring */}
              <div className="absolute inset-0 rounded-full border border-white/10 border-dashed animate-[spin_10s_linear_infinite]" />
              <div className="absolute inset-4 rounded-full border border-primary/20 animate-[spin_15s_linear_infinite_reverse]" />
              
              {/* Avatar Container */}
              <div className="absolute inset-8 rounded-full overflow-hidden glass shadow-2xl border-white/20">
                <img 
                  src={avatar} 
                  alt="Avatar" 
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
                />
              </div>

              {/* Floating Code Card */}
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="absolute -bottom-6 -right-6 p-4 glass rounded-xl border border-white/10 shadow-xl"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2 bg-primary/20 rounded-lg">
                    <Terminal className="w-4 h-4 text-primary" />
                  </div>
                  <span className="font-mono text-xs text-muted-foreground">latest_commit.ts</span>
                </div>
                <div className="space-y-1 font-mono text-[10px] text-gray-400">
                  <p><span className="text-purple-400">const</span> <span className="text-blue-400">future</span> = <span className="text-yellow-400">await</span> build();</p>
                  <p>launch(<span className="text-blue-400">future</span>);</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce hidden md:block"
      >
        <ArrowDown className="text-white/20" />
      </motion.div>
    </section>
  );
}
