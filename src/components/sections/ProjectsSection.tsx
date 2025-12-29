import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ProjectCard } from "../ProjectCard";
import { PROJECTS } from "@/constants/content";

export const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="relative">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent pointer-events-none" />
      
      <div className="relative">
        <motion.span
          variants={itemVariants}
          className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase mb-3 sm:mb-4 block"
        >
          {PROJECTS.LABEL}
        </motion.span>
        
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4"
        >
          {PROJECTS.TITLE}
        </motion.h2>
        
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-8 sm:mb-12"
        >
          {PROJECTS.DESCRIPTION}
        </motion.p>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {PROJECTS.ITEMS.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
