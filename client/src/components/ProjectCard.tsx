import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  image: string;
  index: number;
}

export default function ProjectCard({ title, category, image, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: index * 0.1 }}
      viewport={{ once: true }}
      className="group cursor-pointer"
    >
      <div className="relative overflow-hidden aspect-[4/3] mb-6 bg-secondary">
        <div className="absolute inset-0 bg-primary/20 opacity-0 group-hover:opacity-100 transition-opacity z-10 mix-blend-multiply" />
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
        />
        <div className="absolute top-4 right-4 z-20 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-4 group-hover:translate-x-0">
          <div className="bg-white p-3 rounded-full">
            <ArrowUpRight className="w-6 h-6 text-black" />
          </div>
        </div>
      </div>
      
      <div className="flex justify-between items-end border-b border-border pb-4 group-hover:border-primary transition-colors">
        <div>
          <h3 className="font-display text-3xl font-bold mb-1 group-hover:text-primary transition-colors">{title}</h3>
          <p className="font-sans text-muted-foreground">{category}</p>
        </div>
        <span className="font-mono text-sm text-muted-foreground">0{index + 1}</span>
      </div>
    </motion.div>
  );
}
