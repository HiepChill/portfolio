import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GradientButton } from "@/components/ui/GradientButton";
import { BackToTop } from "@/components/BackToTop";

const projectsData: Record<string, {
  title: string;
  description: string;
  fullDescription: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  features: string[];
}> = {
  "llm-trading-agent": {
    title: "LLM Trading Agent",
    description: "An autonomous trading agent powered by GPT-4",
    fullDescription: `This project implements a fully autonomous trading agent that leverages GPT-4's reasoning capabilities to analyze market conditions and execute trades on cryptocurrency exchanges.
    
The system uses a modular architecture with separate components for data ingestion, analysis, decision-making, and execution. Risk management is built into the core decision loop.`,
    techStack: ["Python", "LangChain", "GPT-4", "CCXT", "Redis", "FastAPI"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    features: ["Real-time market data processing", "Multi-exchange support", "Sentiment analysis", "Risk management", "Backtesting framework", "Performance dashboard"],
  },
  "defi-risk-analyzer": {
    title: "DeFi Risk Analyzer",
    description: "Real-time risk assessment for DeFi protocols",
    fullDescription: `A comprehensive risk assessment tool for DeFi protocols analyzing smart contract vulnerabilities, liquidity depth, and protocol health metrics.`,
    techStack: ["Python", "Web3.py", "React", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com",
    features: ["Smart contract scanning", "Liquidity analysis", "Protocol monitoring", "Custom risk scoring", "Real-time alerts"],
  },
  "crypto-sentiment-dashboard": {
    title: "Crypto Sentiment Dashboard",
    description: "Real-time sentiment aggregation platform",
    fullDescription: `A real-time dashboard aggregating sentiment from Twitter, Reddit, and news sources using state-of-the-art NLP models.`,
    techStack: ["FastAPI", "Transformers", "React", "D3.js", "PostgreSQL"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    features: ["Multi-platform aggregation", "Fine-tuned models", "Interactive visualizations", "Historical analysis", "API access"],
  },
  "quant-research-platform": {
    title: "Quant Research Platform",
    description: "End-to-end quantitative research platform",
    fullDescription: `A comprehensive platform for quantitative research including backtesting, factor analysis, and portfolio optimization with ML-based alpha generation.`,
    techStack: ["Python", "PyTorch", "Ray", "TimescaleDB", "React"],
    githubUrl: "https://github.com",
    features: ["Advanced backtesting", "Factor analysis", "ML alpha generation", "Portfolio optimization", "Risk analytics", "Distributed computing"],
  },
};

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-4">Project not found</h1>
          <Link to="/" className="text-primary hover:text-accent">Go back home</Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="container max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="mb-6 sm:mb-8">
            <Link to="/#projects" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2">
              <ArrowLeft size={18} />Back to Projects
            </Link>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="mb-6 sm:mb-8">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-3 sm:mb-4">{project.title}</h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground mb-4 sm:mb-6">{project.description}</p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
              {project.githubUrl && <GradientButton variant="outline" onClick={() => window.open(project.githubUrl, "_blank", "noopener,noreferrer")} className="w-full sm:w-auto"><Github size={18} />View Code</GradientButton>}
              {project.demoUrl && <GradientButton variant="primary" onClick={() => window.open(project.demoUrl, "_blank", "noopener,noreferrer")} className="w-full sm:w-auto"><ExternalLink size={18} />Live Demo</GradientButton>}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="mb-8 sm:mb-12">
            <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Tech Stack</h2>
            <div className="flex flex-wrap gap-2">{project.techStack.map((tech) => <span key={tech} className="px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg bg-secondary text-secondary-foreground text-xs sm:text-sm font-medium">{tech}</span>)}</div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="glass rounded-xl sm:rounded-2xl p-5 sm:p-8 mb-8 sm:mb-12">
            <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Overview</h2>
            <div className="prose prose-sm sm:prose-base prose-invert max-w-none">
              {project.fullDescription.split("\n\n").map((p, i) => <p key={i} className="text-muted-foreground mb-3 sm:mb-4 last:mb-0">{p}</p>)}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
            <h2 className="text-base sm:text-lg font-semibold text-foreground mb-3 sm:mb-4">Key Features</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-2 sm:gap-3">
              {project.features.map((f) => <li key={f} className="flex items-center gap-3 glass rounded-lg p-3 sm:p-4"><span className="w-2 h-2 rounded-full bg-primary shrink-0" /><span className="text-xs sm:text-sm text-muted-foreground">{f}</span></li>)}
            </ul>
          </motion.div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default ProjectPage;
