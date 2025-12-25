import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";

const skills = [
  "LLMs & Generative AI",
  "Deep Learning",
  "Quantitative Analysis",
  "Full-stack ML",
  "Python & PyTorch",
  "React & TypeScript",
  "Crypto Trading",
  "Risk Modeling",
];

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
            About Me
          </motion.span>
          
          <motion.h2
            variants={itemVariants}
            className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-4 sm:mb-6"
          >
            Bridging Data Science, Gen AI & Software Development
          </motion.h2>
          
          <motion.div variants={itemVariants} className="space-y-3 sm:space-y-4 text-sm sm:text-base text-muted-foreground">
            <p>
              I'm a Data Scientist and AI/ML Engineer with a passion for building 
              intelligent systems that solve complex problems in the financial sector. 
              My work sits at the intersection of cutting-edge machine learning and 
              practical software engineering.
            </p>
            <p>
              With deep expertise in Large Language Models, quantitative analysis, 
              and full-stack development, I create end-to-end solutions that transform 
              raw data into actionable insights and autonomous agents.
            </p>
            <p>
              Currently focused on LLM agents for financial analysis, crypto market 
              prediction models, and risk assessment frameworks for DeFi protocols.
            </p>
          </motion.div>
        </div>

        {/* Skills Grid */}
        <motion.div
          variants={itemVariants}
          className="order-1 lg:order-2 grid grid-cols-2 gap-2 sm:gap-3"
        >
          {skills.map((skill, index) => (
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
