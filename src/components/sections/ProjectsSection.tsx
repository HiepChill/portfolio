import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { ProjectCard } from "../ProjectCard";

const projects = [
  {
    title: "LLM Trading Agent",
    slug: "llm-trading-agent",
    description: "An autonomous trading agent powered by GPT-4 that analyzes market sentiment, news, and technical indicators to execute trades on cryptocurrency exchanges.",
    techStack: ["Python", "LangChain", "GPT-4", "CCXT", "Redis"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    featured: true,
  },
  {
    title: "DeFi Risk Analyzer",
    slug: "defi-risk-analyzer",
    description: "Real-time risk assessment tool for DeFi protocols. Analyzes smart contract vulnerabilities, liquidity depth, and protocol health metrics.",
    techStack: ["Python", "Web3.py", "React", "PostgreSQL"],
    githubUrl: "https://github.com",
    featured: false,
  },
  {
    title: "Crypto Sentiment Dashboard",
    slug: "crypto-sentiment-dashboard",
    description: "Real-time dashboard aggregating sentiment from Twitter, Reddit, and news sources using NLP models.",
    techStack: ["FastAPI", "Transformers", "React", "D3.js"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    featured: false,
  },
  {
    title: "Quant Research Platform",
    slug: "quant-research-platform",
    description: "End-to-end platform for quantitative research including backtesting, factor analysis, and portfolio optimization with ML-based alpha generation.",
    techStack: ["Python", "PyTorch", "Ray", "TimescaleDB", "React"],
    githubUrl: "https://github.com",
    featured: true,
  },
];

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
          Featured Work
        </motion.span>
        
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground mb-3 sm:mb-4"
        >
          Projects
        </motion.h2>
        
        <motion.p
          variants={itemVariants}
          className="text-sm sm:text-base text-muted-foreground max-w-2xl mb-8 sm:mb-12"
        >
          A selection of projects showcasing my work in AI/ML, quantitative finance, 
          and full-stack development.
        </motion.p>

        {/* Responsive Bento Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 lg:gap-6">
          {projects.map((project) => (
            <ProjectCard key={project.slug} {...project} />
          ))}
        </div>
      </div>
    </SectionWrapper>
  );
};
