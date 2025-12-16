import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";

interface ProjectCardProps {
  title: string;
  description: string;
  tags: string[];
  image: string;
  size?: "large" | "small";
  index: number;
}

export default function ProjectCard({ title, description, tags, image, size = "small", index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`group relative overflow-hidden rounded-3xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-500 ${
        size === "large" ? "md:col-span-2 md:row-span-2" : "col-span-1"
      }`}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent z-10" />
      
      <img 
        src={image} 
        alt={title} 
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      />

      <div className="relative z-20 h-full flex flex-col justify-end p-6 md:p-8">
        <div className="transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
          <div className="flex justify-between items-start mb-2">
            <h3 className={`font-display font-bold text-white mb-2 ${size === "large" ? "text-3xl md:text-4xl" : "text-xl"}`}>
              {title}
            </h3>
            <div className="p-2 rounded-full bg-white/10 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity">
              <ArrowUpRight className="w-5 h-5 text-white" />
            </div>
          </div>
          
          <p className="text-gray-300 mb-4 line-clamp-2 text-sm md:text-base opacity-0 group-hover:opacity-100 transition-opacity delay-100 duration-500">
            {description}
          </p>

          <div className="flex flex-wrap gap-2">
            {tags.map((tag) => (
              <Badge 
                key={tag} 
                variant="secondary" 
                className="bg-white/10 hover:bg-white/20 text-white border-none backdrop-blur-sm"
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
