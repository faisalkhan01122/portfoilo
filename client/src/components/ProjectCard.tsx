import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  size?: "large" | "small" | "wide" | "tall";
  index: number;
}

export default function ProjectCard({ title, description, tags, image, size = "small", index }: ProjectCardProps) {
  // Determine grid span based on size prop
  const getSpanClass = () => {
    switch (size) {
      case "large": return "md:col-span-2 md:row-span-2";
      case "wide": return "md:col-span-2 md:row-span-1";
      case "tall": return "md:col-span-1 md:row-span-2";
      default: return "col-span-1 row-span-1";
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-3xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-500 ${getSpanClass()}`}
    >
      {/* Background Image with Zoom Effect */}
      <div className="absolute inset-0 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter brightness-[0.7] group-hover:brightness-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-80 group-hover:opacity-60 transition-opacity duration-500" />
      </div>

      {/* Content */}
      <div className="relative z-20 h-full flex flex-col justify-end p-6 md:p-8">
        <div className="transform translate-y-2 group-hover:translate-y-0 transition-transform duration-500">
          
          {/* Header */}
          <div className="flex justify-between items-start mb-3">
            <h3 className={`font-display font-bold text-white leading-tight ${
              size === "large" ? "text-3xl md:text-4xl" : "text-xl md:text-2xl"
            }`}>
              {title}
            </h3>
            <div className="p-3 rounded-full bg-white text-black opacity-0 group-hover:opacity-100 transform translate-x-4 group-hover:translate-x-0 transition-all duration-300">
              <ArrowUpRight className="w-5 h-5" />
            </div>
          </div>
          
          {/* Description */}
          <p className="text-gray-300 mb-6 line-clamp-2 text-sm md:text-base max-w-[90%] opacity-0 group-hover:opacity-100 transition-opacity duration-500 delay-100">
            {description}
          </p>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-black/40 hover:bg-white/20 text-white/80 hover:text-white border border-white/10 backdrop-blur-md transition-colors"
              >
                {tag}
              </Badge>
            ))}
          </div>
        </div>
      </div>
    </motion.div>
  );
}
