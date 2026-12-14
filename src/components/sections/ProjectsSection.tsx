import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ProjectCard } from "../ProjectCard";
import { PROJECTS } from "@/constants/content";
import { projects } from "@/lib/content";

export const ProjectsSection = () => {
  return (
    <SectionWrapper id="projects" className="border-t border-border">
      <div>
        <motion.span
          variants={itemVariants}
          className="section-kicker"
        >
          {PROJECTS.LABEL}
        </motion.span>

        <div className="mt-5 grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(280px,0.55fr)] md:items-end md:gap-12">
          <motion.h2
            variants={itemVariants}
            className="text-3xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl"
          >
            {PROJECTS.TITLE}
          </motion.h2>

          <motion.p
            variants={itemVariants}
            className="max-w-lg text-sm leading-6 text-muted-foreground sm:text-base"
          >
            {PROJECTS.DESCRIPTION}
          </motion.p>
        </div>

        <div className="mt-12 sm:mt-16">
          {projects.map((project, index) => (
            <ProjectCard key={project.slug} {...project} index={index + 1} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
