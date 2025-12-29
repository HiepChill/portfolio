/**
 * Centralized Content Constants
 * 
 * This file contains all UI strings used throughout the portfolio.
 * Organized by section for easy maintenance and localization.
 */

// ============================================================================
// NAVBAR - Used in src/components/Navbar.tsx
// ============================================================================
export const NAVBAR = {
  /** Brand name displayed in the header */
  BRAND_NAME: "Andrew Chu",
  
  /** Navigation links */
  LINKS: [
    { href: "/#about", label: "About" },
    { href: "/#projects", label: "Projects" },
    { href: "/#blog", label: "Blog" },
    { href: "/#contact", label: "Contact" },
  ],
  
  /** Mobile menu footer text */
  MOBILE_FOOTER: "Let's build something amazing",
  
  /** Accessibility labels */
  A11Y: {
    OPEN_MENU: "Open menu",
    CLOSE_MENU: "Close menu",
  },
} as const;

// ============================================================================
// HERO - Used in src/components/sections/HeroSection.tsx
// ============================================================================
export const HERO = {
  /** Profile image alt text */
  PROFILE_ALT: "Andrew Chu",
  
  /** Status badge */
  STATUS_BADGE: "Available for new opportunities",
  
  /** Main headline */
  TITLE: "Data Scientist &",
  TITLE_HIGHLIGHT: "AI/ML Engineer",
  
  /** Sub-headline description */
  DESCRIPTION: {
    INTRO: "Building intelligent systems for complex financial ecosystems.",
    SPECIALIZATION: "Specializing in",
    FINTECH: "Fintech",
    CRYPTO: "Crypto",
    SKILLS: "with expertise in LLMs, quantitative analysis, and full-stack ML.",
  },
  
  /** Call-to-action buttons */
  CTA: {
    PRIMARY: "View Projects",
    SECONDARY: "Read Blog",
  },
} as const;

// ============================================================================
// ABOUT - Used in src/components/sections/AboutSection.tsx
// ============================================================================
export const ABOUT = {
  /** Section label */
  LABEL: "About Me",
  
  /** Section title */
  TITLE: "Bridging Data Science, Gen AI & Software Development",
  
  /** About paragraphs */
  PARAGRAPHS: [
    "I'm a Data Scientist and AI/ML Engineer with a passion for building intelligent systems that solve complex problems in the financial sector. My work sits at the intersection of cutting-edge machine learning and practical software engineering.",
    "With deep expertise in Large Language Models, quantitative analysis, and full-stack development, I create end-to-end solutions that transform raw data into actionable insights and autonomous agents.",
    "Currently focused on LLM agents for financial analysis, crypto market prediction models, and risk assessment frameworks for DeFi protocols.",
  ],
  
  /** Skills list */
  SKILLS: [
    "LLMs & Generative AI",
    "Deep Learning",
    "Quantitative Analysis",
    "Full-stack ML",
    "Python & PyTorch",
    "React & TypeScript",
    "Crypto Trading",
    "Risk Modeling",
  ],
} as const;

// ============================================================================
// PROJECTS - Used in src/components/sections/ProjectsSection.tsx
// ============================================================================
export const PROJECTS = {
  /** Section label */
  LABEL: "Featured Work",
  
  /** Section title */
  TITLE: "Projects",
  
  /** Section description */
  DESCRIPTION: "A selection of projects showcasing my work in AI/ML, quantitative finance, and full-stack development.",
  
  /** Project items */
  ITEMS: [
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
  ],
} as const;

// ============================================================================
// BLOG - Used in src/components/sections/BlogSection.tsx
// ============================================================================
export const BLOG = {
  /** Section label */
  LABEL: "Latest Insights",
  
  /** Section title */
  TITLE: "Blog",
  
  /** View all link text */
  VIEW_ALL: "View All Articles",
  
  /** Blog post items */
  POSTS: [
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
  ],
} as const;

// ============================================================================
// CONTACT - Used in src/components/sections/ContactSection.tsx
// ============================================================================
export const CONTACT = {
  /** Section label */
  LABEL: "Get In Touch",
  
  /** Section title */
  TITLE: "Let's Work Together",
  
  /** Section description */
  DESCRIPTION: "Have a project in mind or want to discuss opportunities? I'd love to hear from you.",
  
  /** Form labels and placeholders */
  FORM: {
    NAME_LABEL: "Name",
    NAME_PLACEHOLDER: "Your name",
    EMAIL_LABEL: "Email",
    EMAIL_PLACEHOLDER: "your@email.com",
    MESSAGE_LABEL: "Message",
    MESSAGE_PLACEHOLDER: "Tell me about your project...",
    SUBMIT_BUTTON: "Send Message",
    SUBMITTING: "Sending...",
    SUBMITTED: "Sent!",
  },
  
  /** Toast messages */
  TOAST: {
    SUCCESS_TITLE: "Message sent!",
    SUCCESS_DESCRIPTION: "Thank you for reaching out. I'll get back to you soon.",
  },
  
  /** Social section */
  SOCIAL: {
    TITLE: "Connect With Me",
    LINKS: [
      { id: "github", href: "https://github.com/HiepChill", label: "GitHub" },
      { id: "linkedin", href: "https://www.linkedin.com/in/andrewchu10/", label: "LinkedIn" },
      { id: "facebook", href: "https://facebook.com/hiepchu03", label: "Facebook" },
      { id: "email", href: "mailto:cmvhiep.work@gmail.com", label: "Email" },
    ],
  },
  
  /** Info box */
  INFO: {
    DESCRIPTION: "Based in the digital realm, working with clients globally. Available for freelance projects, consulting, and full-time opportunities.",
    EMAIL: "cmvhiep.work@gmail.com",
  },
} as const;

// ============================================================================
// FOOTER - Used in src/components/Footer.tsx
// ============================================================================
export const FOOTER = {
  /** Copyright text (year is dynamic) */
  COPYRIGHT: "Portfolio. All rights reserved.",
  
  /** Built with text */
  BUILT_WITH: "Built with React & Tailwind CSS",
} as const;

// ============================================================================
// Combined export for convenience
// ============================================================================
export const CONTENT = {
  NAVBAR,
  HERO,
  ABOUT,
  PROJECTS,
  BLOG,
  CONTACT,
  FOOTER,
} as const;
