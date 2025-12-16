import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Menu, X, Code2, Github, Twitter, Linkedin } from "lucide-react";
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
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex justify-center pt-6 px-4`}
      >
        <div className={`
          flex items-center gap-2 p-2 rounded-full border border-white/5 transition-all duration-300
          ${scrolled ? "bg-black/50 backdrop-blur-xl shadow-2xl border-white/10 scale-95" : "bg-black/20 backdrop-blur-md"}
        `}>
          {/* Logo */}
          <div 
            className="flex items-center gap-2 px-4 py-2 cursor-pointer hover:bg-white/5 rounded-full transition-colors"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
              <Code2 className="w-4 h-4 text-white" />
            </div>
            <span className="font-display font-bold text-lg hidden sm:block">
              Portfolio
            </span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1 mx-2">
            {navLinks.map((link) => (
              <button
                key={link.name}
                onClick={() => scrollToSection(link.id)}
                className="px-4 py-2 text-sm font-medium rounded-full hover:bg-white/10 text-muted-foreground hover:text-foreground transition-all"
              >
                {link.name}
              </button>
            ))}
          </div>

          {/* Socials / Action */}
          <div className="hidden md:flex items-center gap-2 pl-2 border-l border-white/10">
            <a href="#" className="p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground">
              <Github className="w-4 h-4" />
            </a>
            <a href="#" className="p-2 rounded-full hover:bg-white/10 transition-colors text-muted-foreground hover:text-foreground">
              <Twitter className="w-4 h-4" />
            </a>
            <Button 
              onClick={() => scrollToSection('contact')}
              size="sm"
              className="rounded-full bg-white text-black hover:bg-gray-200 ml-2"
            >
              Let's Talk
            </Button>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden p-3 rounded-full hover:bg-white/10 text-foreground" 
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            className="fixed top-24 left-4 right-4 z-40 bg-[#0A0A0A] border border-white/10 rounded-2xl p-6 md:hidden shadow-2xl"
          >
            <div className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <button
                  key={link.name}
                  onClick={() => scrollToSection(link.id)}
                  className="p-4 text-lg font-medium text-left rounded-xl hover:bg-white/5 transition-colors"
                >
                  {link.name}
                </button>
              ))}
              <div className="h-px bg-white/10 my-2" />
              <div className="flex gap-4 p-2 justify-center">
                <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10"><Github className="w-5 h-5" /></a>
                <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10"><Twitter className="w-5 h-5" /></a>
                <a href="#" className="p-3 rounded-full bg-white/5 hover:bg-white/10"><Linkedin className="w-5 h-5" /></a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
