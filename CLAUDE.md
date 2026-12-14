# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

A personal portfolio website built with React 18 + TypeScript + Vite, deployed to GitHub Pages (repo `HiepChill/portfolio`, `gh-pages` branch) on the custom domain `https://andrewchu.cv` (`public/CNAME`).

## Commands

- `npm run dev` — Start dev server (port 8080)
- `npm run build` — Production build to `/dist`
- `npm run lint` — ESLint check
- `npm run preview` — Preview production build locally
- `npm run deploy` — Build and deploy to GitHub Pages via gh-pages

No test framework is configured.

## Architecture

**Routing**: React Router DOM with `HashRouter` (required for GitHub Pages compatibility). Routes defined in `App.tsx`. Non-index pages are lazy-loaded.

**Styling**: Tailwind CSS with class-based dark mode. Theme colors use CSS custom properties in HSL format (defined in `index.css`). Custom animations (fade-up, fade-in, pulse-glow, gradient-shift) defined in `tailwind.config.ts`.

**UI Components**: shadcn/ui (Radix UI + Tailwind) in `src/components/ui/`. Custom components include `GradientButton`, `GlassCard`, and `SectionWrapper` (scroll-triggered animation wrapper using Framer Motion).

**Content System**: Journal posts and projects are markdown files with YAML frontmatter:
- Journal posts: `src/content/journal/*.md` — run `pnpm journal:new "Post title"` to scaffold a draft
- Journal images: `public/journal/<slug>/` — cover and inline images live with the post slug
- Projects: `src/content/projects/*.md` — add a new `.md` file to create a new project
- Loaded at build time via Vite `import.meta.glob` in `src/lib/content.ts`
- UI-only strings (labels, section titles) remain in `src/constants/content.ts`

**Pages**: `src/pages/` — `Index.tsx` (home), `ProjectPage.tsx`, `JournalPage.tsx`, `JournalPostPage.tsx`, `NotFound.tsx`.

**Sections**: `src/components/sections/` — Page sections (HeroSection, AboutSection, ProjectsSection, BlogSection, ContactSection) compose the Index page.

## Key Conventions

- Path alias: `@/*` maps to `src/*` (configured in tsconfig and vite.config)
- Vite `base` is relative (`"./"`) so the build works at the domain root; `public/CNAME` must stay, since `gh-pages -d dist` replaces the branch on every deploy
- Animations use Framer Motion `whileInView` for viewport-triggered entrance effects
- Mobile breakpoint: 768px (see `src/hooks/use-mobile.tsx`)
- No backend — fully static site, no API calls
