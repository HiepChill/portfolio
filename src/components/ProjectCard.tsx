import { cn } from "@/lib/utils";
import { motion } from "framer-motion";
import { ArrowUpRight, Github } from "lucide-react";
import { Link } from "react-router-dom";
import { itemVariants } from "./ui/SectionWrapper";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: readonly string[];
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
        "group glass rounded-xl sm:rounded-2xl p-4 sm:p-6 md:p-8 glass-hover relative overflow-hidden",
        featured && "sm:col-span-2 lg:row-span-2",
        className
      )}
    >
      {/* Gradient overlay on hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 mb-3 sm:mb-4">
          <h3 className={cn(
            "font-semibold text-foreground group-hover:text-primary transition-colors",
            featured ? "text-xl sm:text-2xl md:text-3xl" : "text-lg sm:text-xl"
          )}>
            {title}
          </h3>
          <div className="flex gap-2 shrink-0">
            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-secondary/50 hover:bg-secondary text-muted-foreground hover:text-foreground transition-all min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="View on GitHub"
              >
                <Github size={18} />
              </a>
            )}
            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-primary/20 hover:bg-primary text-primary hover:text-primary-foreground transition-all min-w-[40px] min-h-[40px] flex items-center justify-center"
                aria-label="View live demo"
              >
                <ArrowUpRight size={18} />
              </a>
            )}
          </div>
        </div>

        {/* Description */}
        <p className={cn(
          "text-muted-foreground mb-4 sm:mb-6 flex-grow",
          featured ? "text-sm sm:text-base md:text-lg" : "text-xs sm:text-sm"
        )}>
          {description}
        </p>

        {/* Tech Stack */}
        <div className="flex flex-wrap gap-1.5 sm:gap-2 mb-3 sm:mb-4">
          {techStack.map((tech) => (
            <span
              key={tech}
              className="px-2 sm:px-3 py-0.5 sm:py-1 text-[10px] sm:text-xs font-medium rounded-full bg-secondary text-secondary-foreground"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* View Project Link */}
        <Link
          to={`/projects/${slug}`}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-primary hover:text-accent transition-colors group/link py-2"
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
