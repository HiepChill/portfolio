import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BlogCard } from "@/components/BlogCard";
import { BackToTop } from "@/components/BackToTop";

const allPosts = [
  {
    title: "Building Autonomous LLM Agents for Financial Analysis",
    slug: "llm-agents-financial-analysis",
    excerpt: "A deep dive into architecting LLM-powered agents that can analyze financial data, generate reports, and make trading decisions with minimal human intervention.",
    date: "Dec 15, 2024",
    readingTime: "12 min read",
    tags: ["LLMs", "Finance", "Agents"],
  },
  {
    title: "Quantitative Risk Modeling in DeFi: A Practical Guide",
    slug: "quant-risk-modeling-defi",
    excerpt: "Exploring methodologies for assessing and quantifying risk in decentralized finance protocols, from smart contract analysis to liquidity risk assessment.",
    date: "Nov 28, 2024",
    readingTime: "9 min read",
    tags: ["DeFi", "Risk", "Quantitative"],
  },
  {
    title: "Fine-tuning LLMs for Crypto Market Sentiment Analysis",
    slug: "finetuning-llms-crypto-sentiment",
    excerpt: "How to fine-tune open-source LLMs on domain-specific data to achieve state-of-the-art performance in cryptocurrency sentiment classification.",
    date: "Oct 12, 2024",
    readingTime: "15 min read",
    tags: ["NLP", "Crypto", "ML"],
  },
];

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="container max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6 sm:mb-8"
          >
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </motion.div>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 sm:mb-12"
          >
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-foreground mb-3 sm:mb-4">
              Blog
            </h1>
            <p className="text-base sm:text-lg md:text-xl text-muted-foreground max-w-2xl">
              Thoughts on AI, machine learning, quantitative finance, and building 
              intelligent systems for the crypto ecosystem.
            </p>
          </motion.div>

          {/* Posts Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-6"
          >
            {allPosts.map((post) => (
              <BlogCard key={post.slug} {...post} />
            ))}
          </motion.div>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default BlogPage;
