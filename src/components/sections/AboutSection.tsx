import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ABOUT } from "@/constants/content";

export const AboutSection = () => {
  return (
    <SectionWrapper id="about" className="border-t border-border">
      <div className="grid gap-10 md:grid-cols-[minmax(0,1.15fr)_minmax(260px,0.85fr)] md:gap-16 lg:gap-24">
        <div>
          <motion.span
            variants={itemVariants}
            className="section-kicker"
          >
            {ABOUT.LABEL}
          </motion.span>

          <motion.h2
            variants={itemVariants}
            className="mt-5 max-w-xl text-3xl font-medium leading-tight tracking-[-0.03em] text-foreground sm:text-4xl lg:text-5xl"
          >
            {ABOUT.TITLE}
          </motion.h2>

          <motion.div
            variants={itemVariants}
            className="mt-8 max-w-2xl space-y-5 text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8"
          >
            {ABOUT.PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>
        </div>

        <motion.div
          variants={itemVariants}
          className="self-end border-t border-border"
        >
          {ABOUT.SKILLS.map((skill, index) => (
            <div
              key={skill}
              className="flex items-center justify-between border-b border-border py-4 text-sm text-foreground sm:py-5 sm:text-base"
            >
              <span>{skill}</span>
              <span className="font-mono text-xs text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            </div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
