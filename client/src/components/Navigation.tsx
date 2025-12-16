import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, Code2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "framer-motion";

export default function Navigation() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [, setLocation] = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const y = element.getBoundingClientRect().top + window.scrollY - 100;
      window.scrollTo({ top: y, behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: "Projects", id: "projects" },
    { name: "Stack", id: "stack" },
    { name: "About", id: "about" },
  ];

  return (
    <>
      <nav
        className={`fixed top-4 left-0 right-0 z-50 transition-all duration-300 px-4 md:px-0`}
      >
        <div className={`mx-auto max-w-5xl rounded-2xl transition-all duration-300 ${
          scrolled 
            ? "glass shadow-2xl bg-black/40 backdrop-blur-xl border-white/10 py-3 px-6" 
            : "bg-transparent py-6 px-6"
        }`}>
          <div className="flex justify-between items-center">
            <div 
              className="flex items-center gap-2 cursor-pointer group"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            >
              <div className="p-2 rounded-lg bg-primary/10 group-hover:bg-primary/20 transition-colors">
                <Code2 className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-bold text-xl tracking-tight">
                Dev<span className="text-primary">.</span>Portfolio
              </span>
            </div>

            {/* Desktop Nav */}
            <div className="hidden md:flex gap-1 items-center bg-secondary/50 p-1 rounded-full border border-white/5 backdrop-blur-md">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="px-5 py-2 text-sm font-medium rounded-full hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all"
                >
                  {link.name}
                </button>
              ))}
            </div>

            <div className="hidden md:block">
              <Button 
                onClick={() => scrollToSection('contact')}
                className="rounded-full font-medium bg-primary hover:bg-primary/90 text-white shadow-[0_0_20px_rgba(124,58,237,0.3)] hover:shadow-[0_0_30px_rgba(124,58,237,0.5)] transition-all duration-300"
              >
                Let's Talk
              </Button>
            </div>

            {/* Mobile Toggle */}
            <button 
              className="md:hidden p-2 text-foreground" 
              onClick={() => setIsOpen(!isOpen)}
            >
              {isOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-background/95 backdrop-blur-3xl pt-24 px-6 md:hidden flex flex-col gap-6"
          >
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="text-3xl font-display font-bold text-left text-muted-foreground hover:text-primary transition-colors"
              >
                {link.name}
              </button>
            ))}
            <Button 
              onClick={() => scrollToSection('contact')}
              size="lg"
              className="w-full mt-8 bg-primary hover:bg-primary/90"
            >
              Let's Talk
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
