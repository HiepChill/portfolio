import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ABOUT } from "@/constants/content";

export const AboutSection = () => {
  return (
    <SectionWrapper id="about">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 lg:gap-16 items-center">
        {/* Text Content */}
        <div className="order-2 lg:order-1">
          <motion.span
            variants={itemVariants}
            className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase mb-3 sm:mb-4 block"
          >
            {ABOUT.LABEL}
          </motion.span>
          
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6"
          >
            {ABOUT.TITLE}
          </motion.h2>
          
          <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
            {ABOUT.PARAGRAPHS.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={itemVariants}
          className="order-1 lg:order-2 grid grid-cols-2 gap-2 sm:gap-3"
        >
          {ABOUT.SKILLS.map((skill, index) => (
            <motion.div
              key={skill}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              viewport={{ once: false }}
              whileHover={{ scale: 1.05, y: -2 }}
              className="glass rounded-lg sm:rounded-xl p-3 sm:p-4 text-center glass-hover"
            >
              <span className="text-xs sm:text-sm font-medium text-foreground">{skill}</span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </SectionWrapper>
  );
};
