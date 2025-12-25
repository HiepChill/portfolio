import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { itemVariants } from "./ui/SectionWrapper";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  slug: string;
  featured?: boolean;
  className?: string;
}

export const ProjectCard = ({
  title,
  description,
  techStack,
  githubUrl,
  demoUrl,
  slug,
  featured = false,
  className,
}: ProjectCardProps) => {
  return (
    <motion.div
      variants={itemVariants}
      className={cn(
        "group glass rounded-2xl p-6 md:p-8 glass-hover relative overflow-hidden",
        featured && "md:col-span-2 md:row-span-2",
        className
      )}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <h3 className={cn(
            "font-semibold text-foreground group-hover:text-primary transition-colors",
            featured ? "text-2xl md:text-3xl" : "text-xl"
          )}>
            {title}
          </h3>
          <div className="flex gap-2">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all"
              >
                <Github size={18} />
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-primary/20 hover:bg-primary text-primary hover:text-primary-foreground transition-all"
              >
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className={cn(
          "text-muted-foreground mb-6 flex-grow",
          featured ? "text-base md:text-lg" : "text-sm"
        )}>
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-2 mb-4">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-3 py-1 text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Project Link */}
        <Link
          to={`/projects/${slug}`}
          className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors group/link"
        >
          View Details
          <ArrowUpRight 
            size={16} 
            className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" 
          />
        </Link>
      </div>
    </motion.div>
  );
};
