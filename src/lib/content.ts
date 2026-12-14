/**
 * Markdown content loader using Vite's import.meta.glob.
 *
 * Projects and journal posts are loaded from Markdown at build time.
 *
 * Each file needs YAML frontmatter between --- delimiters.
 */

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export interface Project {
  title: string;
  slug: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  demoUrl?: string;
  featured: boolean;
  features: string[];
  content: string;
}

export interface JournalPost {
  title: string;
  slug: string;
  publishedAt: string;
  displayDate: string;
  excerpt: string;
  tags: string[];
  cover?: string;
  readingTime: string;
  draft: boolean;
  content: string;
}

// ---------------------------------------------------------------------------
// Frontmatter parser (no external dependency needed)
// ---------------------------------------------------------------------------

function parseScalarValue(rawValue: string): unknown {
  const value = rawValue.trim();

  if (value.startsWith("[") && value.endsWith("]")) {
    const inner = value.slice(1, -1).trim();
    if (!inner) return [];

    const items: string[] = [];
    let current = "";
    let quote = "";

    for (const character of inner) {
      if ((character === '"' || character === "'") && (!quote || quote === character)) {
        quote = quote ? "" : character;
        current += character;
      } else if (character === "," && !quote) {
        items.push(current.trim());
        current = "";
      } else {
        current += character;
      }
    }

    items.push(current.trim());
    return items.filter(Boolean).map(parseScalarValue);
  }

  if (value.startsWith('"') && value.endsWith('"')) {
    try {
      return JSON.parse(value);
    } catch {
      return value.slice(1, -1);
    }
  }

  if (value.startsWith("'") && value.endsWith("'")) {
    return value.slice(1, -1).replace(/''/g, "'");
  }

  if (/^true$/i.test(value)) return true;
  if (/^false$/i.test(value)) return false;
  return value;
}

function parseFrontmatter(raw: string): { data: Record<string, unknown>; content: string } {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n([\s\S]*)$/);
  if (!match) return { data: {}, content: raw };

  const yamlBlock = match[1];
  const content = match[2].trim();
  const data: Record<string, unknown> = {};

  let currentKey = "";
  let collectingArray = false;
  let arrayItems: unknown[] = [];

  for (const line of yamlBlock.split("\n")) {
    const trimmed = line.trim();

    // Array item (  - value)
    if (collectingArray && trimmed.startsWith("- ")) {
      arrayItems.push(parseScalarValue(trimmed.slice(2)));
      continue;
    }

    // Flush previous array
    if (collectingArray) {
      data[currentKey] = arrayItems;
      collectingArray = false;
      arrayItems = [];
    }

    // Key: value pair
    const kvMatch = trimmed.match(/^(\w+)\s*:\s*(.*)$/);
    if (!kvMatch) continue;

    const [, key, rawValue] = kvMatch;
    const value = rawValue.trim();

    if (value === "") {
      // Start of array block
      currentKey = key;
      collectingArray = true;
      arrayItems = [];
    } else {
      data[key] = parseScalarValue(value);
    }
  }

  // Flush trailing array
  if (collectingArray) {
    data[currentKey] = arrayItems;
  }

  return { data, content };
}

// ---------------------------------------------------------------------------
// Glob imports (resolved at build time by Vite)
// ---------------------------------------------------------------------------

const projectModules = import.meta.glob<string>("../content/projects/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

const journalModules = import.meta.glob<string>("../content/journal/*.md", {
  eager: true,
  query: "?raw",
  import: "default",
});

// ---------------------------------------------------------------------------
// Loaders
// ---------------------------------------------------------------------------

function loadProjects(): Project[] {
  const projects: Project[] = [];

  for (const raw of Object.values(projectModules)) {
    const { data, content } = parseFrontmatter(raw);
    projects.push({
      title: data.title as string,
      slug: data.slug as string,
      description: data.description as string,
      techStack: (data.techStack as string[]) ?? [],
      githubUrl: data.githubUrl as string | undefined,
      demoUrl: data.demoUrl as string | undefined,
      featured: data.featured === true,
      features: (data.features as string[]) ?? [],
      content,
    });
  }

  return projects;
}

function formatJournalDate(date: string): string {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(`${date}T00:00:00Z`));
}

function estimateReadingTime(content: string): string {
  const wordCount = content
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

  return `${Math.max(1, Math.ceil(wordCount / 220))} min read`;
}

function loadJournalPosts(): JournalPost[] {
  const posts: JournalPost[] = [];

  for (const raw of Object.values(journalModules)) {
    const { data, content } = parseFrontmatter(raw);

    // Only an explicit `draft: false` publishes. Missing or invalid values stay safe.
    const isDraft = data.draft !== false;
    if (isDraft && !import.meta.env.DEV) continue;

    const publishedAt = data.publishedAt as string;
    posts.push({
      title: data.title as string,
      slug: data.slug as string,
      publishedAt,
      displayDate: formatJournalDate(publishedAt),
      excerpt: data.excerpt as string,
      tags: (data.tags as string[]) ?? [],
      cover: data.cover as string | undefined,
      readingTime:
        (data.readingTime as string | undefined) ?? estimateReadingTime(content),
      draft: isDraft,
      content,
    });
  }

  return posts.sort(
    (a, b) =>
      new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime(),
  );
}

// ---------------------------------------------------------------------------
// Cached exports (computed once at module load)
// ---------------------------------------------------------------------------

export const projects: Project[] = loadProjects();
export const journalPosts: JournalPost[] = loadJournalPosts();

/** Lookup helpers */
export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getJournalPost(slug: string): JournalPost | undefined {
  return journalPosts.find((post) => post.slug === slug);
}
