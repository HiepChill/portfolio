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
    { href: "/#projects", label: "Work" },
    { href: "/journal", label: "Journal" },
    { href: "/#about", label: "About" },
    { href: "/#contact", label: "Contact" },
  ],
  
  /** Mobile menu footer text */
  MOBILE_FOOTER: "Data · AI · Product engineering",
  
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
  STATUS_BADGE: "Available for selected opportunities",
  
  /** Main headline */
  TITLE: "Building useful intelligence",
  TITLE_HIGHLIGHT: "for complex decisions.",
  
  /** Sub-headline description */
  DESCRIPTION: {
    INTRO: "I design and ship data products that turn complex signals into clear decisions.",
    SPECIALIZATION: "Working across",
    FINTECH: "machine learning",
    CRYPTO: "quantitative systems",
    SKILLS: "with a focus on clarity, reliability, and measurable outcomes.",
  },
  
  /** Call-to-action buttons */
  CTA: {
    PRIMARY: "Explore selected work",
    SECONDARY: "Start a conversation",
  },
} as const;

// ============================================================================
// ABOUT - Used in src/components/sections/AboutSection.tsx
// ============================================================================
export const ABOUT = {
  /** Section label */
  LABEL: "Profile",
  
  /** Section title */
  TITLE: "From raw data to dependable products.",
  
  /** About paragraphs */
  PARAGRAPHS: [
    "I'm a Data Scientist and AI/ML Engineer working at the intersection of machine learning, quantitative research, and software engineering.",
    "I care about the whole system: framing the problem, building the model, designing the interface, and making the result useful in practice.",
  ],
  
  /** Skills list */
  SKILLS: [
    "LLMs & applied AI",
    "Quantitative research",
    "Machine learning systems",
    "Python & PyTorch",
    "React & TypeScript",
    "Product prototyping",
  ],
} as const;

// ============================================================================
// PROJECTS - Used in src/components/sections/ProjectsSection.tsx
// ============================================================================
export const PROJECTS = {
  /** Section label */
  LABEL: "Selected work",

  /** Section title */
  TITLE: "Projects & experiments",

  /** Section description */
  DESCRIPTION: "A focused selection of work across applied AI, quantitative systems, and product engineering.",
} as const;

// ============================================================================
// CONTACT - Used in src/components/sections/ContactSection.tsx
// ============================================================================
export const CONTACT = {
  /** Section label */
  LABEL: "Contact",
  
  /** Section title */
  TITLE: "Let's make something useful.",
  
  /** Section description */
  DESCRIPTION: "For collaborations, product ideas, or a thoughtful conversation about data and AI, email is the best place to start.",
  
  /** Social section */
  SOCIAL: {
    TITLE: "Elsewhere",
    LINKS: [
      { id: "github", href: "https://github.com/HiepChill", label: "GitHub" },
      { id: "linkedin", href: "https://www.linkedin.com/in/andrewchu10/", label: "LinkedIn" },
      { id: "email", href: "mailto:cmvhiep.work@gmail.com", label: "Email" },
    ],
  },
  
  /** Info box */
  INFO: {
    DESCRIPTION: "Open to meaningful product work, research collaborations, and selected opportunities.",
    EMAIL: "cmvhiep.work@gmail.com",
  },
} as const;

// ============================================================================
// FOOTER - Used in src/components/Footer.tsx
// ============================================================================
export const FOOTER = {
  /** Copyright text (year is dynamic) */
  COPYRIGHT: "Andrew Chu.",
  
  /** Built with text */
  BUILT_WITH: "Data · AI · Product engineering",
} as const;

// ============================================================================
// Combined export for convenience
// ============================================================================
export const CONTENT = {
  NAVBAR,
  HERO,
  ABOUT,
  PROJECTS,
  CONTACT,
  FOOTER,
} as const;
