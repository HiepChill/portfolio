import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Github, ExternalLink } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { GradientButton } from "@/components/ui/GradientButton";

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
    fullDescription: `This project implements a fully autonomous trading agent that leverages GPT-4's reasoning capabilities 
    to analyze market conditions and execute trades on cryptocurrency exchanges. The agent processes real-time market data, 
    news sentiment, and technical indicators to make informed trading decisions.
    
    The system uses a modular architecture with separate components for data ingestion, analysis, decision-making, and execution. 
    Risk management is built into the core decision loop, with configurable position sizing and stop-loss mechanisms.`,
    techStack: ["Python", "LangChain", "GPT-4", "CCXT", "Redis", "FastAPI"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    features: [
      "Real-time market data processing",
      "Multi-exchange support via CCXT",
      "Sentiment analysis from news sources",
      "Configurable risk management",
      "Backtesting framework",
      "Performance analytics dashboard",
    ],
  },
  "defi-risk-analyzer": {
    title: "DeFi Risk Analyzer",
    description: "Real-time risk assessment for DeFi protocols",
    fullDescription: `A comprehensive risk assessment tool designed for DeFi protocols. This platform analyzes smart contract 
    vulnerabilities, liquidity depth, protocol health metrics, and historical performance to provide actionable risk scores.
    
    Built for both retail users and institutional investors, the platform offers customizable risk thresholds and alerting 
    mechanisms for portfolio monitoring.`,
    techStack: ["Python", "Web3.py", "React", "PostgreSQL", "Redis"],
    githubUrl: "https://github.com",
    features: [
      "Smart contract vulnerability scanning",
      "Liquidity analysis across DEXs",
      "Protocol health monitoring",
      "Custom risk scoring models",
      "Real-time alerts",
    ],
  },
  "crypto-sentiment-dashboard": {
    title: "Crypto Sentiment Dashboard",
    description: "Real-time sentiment aggregation platform",
    fullDescription: `A real-time dashboard that aggregates and analyzes sentiment from Twitter, Reddit, Discord, and news sources 
    using state-of-the-art NLP models. The platform provides actionable insights for traders and researchers.`,
    techStack: ["FastAPI", "Transformers", "React", "D3.js", "PostgreSQL"],
    githubUrl: "https://github.com",
    demoUrl: "https://demo.com",
    features: [
      "Multi-platform data aggregation",
      "Fine-tuned sentiment models",
      "Interactive visualizations",
      "Historical trend analysis",
      "API access for integration",
    ],
  },
  "quant-research-platform": {
    title: "Quant Research Platform",
    description: "End-to-end quantitative research platform",
    fullDescription: `A comprehensive platform for quantitative research including backtesting, factor analysis, and portfolio 
    optimization. Features ML-based alpha generation and risk modeling capabilities.`,
    techStack: ["Python", "PyTorch", "Ray", "TimescaleDB", "React"],
    githubUrl: "https://github.com",
    features: [
      "Advanced backtesting engine",
      "Factor analysis tools",
      "ML-based alpha generation",
      "Portfolio optimization",
      "Risk analytics",
      "Distributed computing with Ray",
    ],
  },
};

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? projectsData[slug] : null;

  if (!project) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-foreground mb-4">Project not found</h1>
          <Link to="/" className="text-primary hover:text-accent">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-16 px-4 md:px-8 max-w-4xl mx-auto">
        {/* Back button */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="mb-8"
        >
          <Link
            to="/#projects"
            className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft size={18} />
            Back to Projects
          </Link>
        </motion.div>

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            {project.title}
          </h1>
          <p className="text-xl text-muted-foreground mb-6">
            {project.description}
          </p>
          
          {/* Actions */}
          <div className="flex gap-4">
            {project.githubUrl && (
              <GradientButton variant="outline" onClick={() => window.open(project.githubUrl, "_blank")}>
                <Github size={18} />
                View Code
              </GradientButton>
            )}
            {project.demoUrl && (
              <GradientButton variant="primary" onClick={() => window.open(project.demoUrl, "_blank")}>
                <ExternalLink size={18} />
                Live Demo
              </GradientButton>
            )}
          </div>
        </motion.div>

        {/* Tech Stack */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Tech Stack</h2>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="px-4 py-2 rounded-lg bg-secondary text-secondary-foreground text-sm font-medium"
              >
                {tech}
              </span>
            ))}
          </div>
        </motion.div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="glass rounded-2xl p-8 mb-12"
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Overview</h2>
          <div className="prose prose-invert max-w-none">
            {project.fullDescription.split("\n\n").map((paragraph, idx) => (
              <p key={idx} className="text-muted-foreground mb-4 last:mb-0">
                {paragraph}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Features */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-lg font-semibold text-foreground mb-4">Key Features</h2>
          <ul className="grid md:grid-cols-2 gap-3">
            {project.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-3 glass rounded-lg p-4"
              >
                <span className="w-2 h-2 rounded-full bg-primary flex-shrink-0" />
                <span className="text-muted-foreground">{feature}</span>
              </li>
            ))}
          </ul>
        </motion.div>
      </main>
      <Footer />
    </div>
  );
};

export default ProjectPage;
