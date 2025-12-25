import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ArrowLeft, Clock, Calendar } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { BackToTop } from "@/components/BackToTop";

const blogPostsData: Record<string, {
  title: string;
  date: string;
  readingTime: string;
  tags: string[];
  content: string;
}> = {
  "llm-agents-financial-analysis": {
    title: "Building Autonomous LLM Agents for Financial Analysis",
    date: "December 15, 2024",
    readingTime: "12 min read",
    tags: ["LLMs", "Finance", "Agents"],
    content: `
## Introduction

Large Language Models have revolutionized how we approach complex analytical tasks. In this article, we explore how to architect LLM-powered agents specifically designed for financial analysis.

## The Architecture

Building an effective financial analysis agent requires careful consideration of several key components:

### 1. Data Ingestion Layer

The agent needs access to various data sources:
- Real-time market data feeds
- News aggregators and sentiment sources
- Historical price and volume data
- Company fundamentals and SEC filings

### 2. Analysis Engine

The core LLM is responsible for:
- Synthesizing information from multiple sources
- Identifying patterns and anomalies
- Generating actionable insights

### 3. Action Layer

The agent can take various actions:
- Generate comprehensive reports
- Send alerts on significant events
- Execute trades (with proper safeguards)

## Implementation Considerations

When implementing financial LLM agents, consider:

\`\`\`python
class FinancialAgent:
    def __init__(self, llm, data_sources, risk_params):
        self.llm = llm
        self.data_sources = data_sources
        self.risk_params = risk_params
    
    def analyze(self, query):
        context = self.gather_context(query)
        analysis = self.llm.generate(query, context)
        return self.validate_analysis(analysis)
\`\`\`

## Conclusion

LLM agents represent a paradigm shift in financial analysis, enabling more sophisticated and nuanced decision-making at scale.
    `,
  },
  "quant-risk-modeling-defi": {
    title: "Quantitative Risk Modeling in DeFi: A Practical Guide",
    date: "November 28, 2024",
    readingTime: "9 min read",
    tags: ["DeFi", "Risk", "Quantitative"],
    content: `
## Understanding DeFi Risk

Decentralized Finance presents unique risk modeling challenges that traditional financial frameworks don't fully address.

## Key Risk Categories

### Smart Contract Risk
- Code vulnerabilities
- Upgrade mechanisms
- Admin key exposure

### Liquidity Risk
- Slippage analysis
- Pool depth monitoring
- Flash loan vulnerabilities

### Protocol Risk
- Oracle manipulation
- Governance attacks
- Economic design flaws

## Quantitative Approaches

Modern risk modeling in DeFi requires:

1. **Monte Carlo simulations** for stress testing
2. **Value at Risk (VaR)** adaptations for crypto volatility
3. **Network analysis** for systemic risk assessment

## Conclusion

As DeFi matures, sophisticated risk modeling becomes essential for sustainable growth.
    `,
  },
  "finetuning-llms-crypto-sentiment": {
    title: "Fine-tuning LLMs for Crypto Market Sentiment Analysis",
    date: "October 12, 2024",
    readingTime: "15 min read",
    tags: ["NLP", "Crypto", "ML"],
    content: `
## The Challenge

General-purpose LLMs often struggle with crypto-specific terminology and sentiment nuances.

## Data Collection

Building a quality dataset requires:
- Twitter/X cryptocurrency discussions
- Reddit r/cryptocurrency posts
- Discord server archives
- Telegram group messages

## Fine-tuning Process

### Step 1: Data Preparation
Clean and label your dataset with sentiment scores.

### Step 2: Model Selection
Start with models like Mistral or Llama that perform well on financial text.

### Step 3: Training Configuration

\`\`\`python
training_args = TrainingArguments(
    learning_rate=2e-5,
    num_train_epochs=3,
    per_device_train_batch_size=8,
    warmup_steps=500,
)
\`\`\`

## Evaluation

Measure performance on:
- Accuracy on held-out test set
- F1 score across sentiment classes
- Real-time prediction latency

## Conclusion

Fine-tuned models significantly outperform general models for crypto sentiment analysis.
    `,
  },
};

const BlogPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? blogPostsData[slug] : null;

  if (!post) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center px-4">
        <div className="text-center">
          <h1 className="text-xl sm:text-2xl font-bold text-foreground mb-4">Post not found</h1>
          <Link to="/" className="text-primary hover:text-accent transition-colors">
            Go back home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-20 sm:pt-24 pb-12 sm:pb-16">
        <div className="container max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="mb-6 sm:mb-8"
          >
            <Link
              to="/blog"
              className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors py-2"
            >
              <ArrowLeft size={18} />
              Back to Blog
            </Link>
          </motion.div>

          {/* Header */}
          <motion.header
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mb-8 sm:mb-12"
          >
            {/* Tags */}
            <div className="flex flex-wrap gap-2 mb-3 sm:mb-4">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 sm:px-3 py-0.5 sm:py-1 text-xs rounded-full bg-primary/10 text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>

            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-foreground mb-4 sm:mb-6 leading-tight">
              {post.title}
            </h1>

            {/* Meta */}
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {post.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {post.readingTime}
              </span>
            </div>
          </motion.header>

          {/* Content with responsive prose */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="prose prose-sm sm:prose-base lg:prose-lg prose-invert max-w-none
              prose-headings:text-foreground prose-headings:font-semibold
              prose-p:text-muted-foreground
              prose-a:text-primary prose-a:no-underline hover:prose-a:underline
              prose-strong:text-foreground
              prose-code:text-primary prose-code:bg-secondary prose-code:px-1.5 prose-code:py-0.5 prose-code:rounded prose-code:text-sm
              prose-pre:bg-secondary prose-pre:border prose-pre:border-border prose-pre:text-sm
              prose-li:text-muted-foreground
              prose-ul:text-muted-foreground
              prose-ol:text-muted-foreground"
          >
            <ReactMarkdown>{post.content}</ReactMarkdown>
          </motion.article>
        </div>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default BlogPostPage;
