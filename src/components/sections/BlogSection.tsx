import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { BlogCard } from "../BlogCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const blogPosts = [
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

export const BlogSection = () => {
  return (
    <SectionWrapper id="blog">
      <motion.span
        variants={itemVariants}
        className="text-primary text-sm font-medium tracking-wider uppercase mb-4 block"
      >
        Latest Insights
      </motion.span>
      
      <div className="flex flex-col md:flex-row md:items-end md:justify-between mb-12">
        <motion.h2
          variants={itemVariants}
          className="text-3xl md:text-4xl font-bold text-foreground mb-4 md:mb-0"
        >
          Blog
        </motion.h2>
        
        <motion.div variants={itemVariants}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-primary hover:text-accent transition-colors group"
          >
            View All Articles
            <ArrowRight 
              size={18} 
              className="group-hover:translate-x-1 transition-transform" 
            />
          </Link>
        </motion.div>
      </div>

      {/* Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {blogPosts.map((post) => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </SectionWrapper>
  );
};
