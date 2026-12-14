import { cn } from "@/lib/utils";
import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";

interface ProjectCardProps {
  title: string;
  description: string;
  techStack: readonly string[];
  githubUrl?: string;
  demoUrl?: string;
  slug: string;
  index?: number;
  featured?: boolean;
  className?: string;
}

export const ProjectCard = ({
  title,
  description,
  techStack,
  githubUrl,
  demoUrl,
  slug,
  index,
  className,
}: ProjectCardProps) => {
  const titleId = `project-${slug}-title`;

  return (
    <article
      aria-labelledby={titleId}
      className={cn(
        "group border-t border-border py-7 sm:py-9",
        className,
      )}
    >
      <div className="grid gap-5 md:grid-cols-[minmax(0,1fr)_minmax(16rem,1.35fr)] md:gap-10">
        <div>
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            {index ? `${String(index).padStart(2, "0")} / ` : ""}Case study
          </p>
          <h3
            id={titleId}
            className="text-xl font-medium tracking-tight text-foreground sm:text-2xl"
          >
            {title}
          </h3>
        </div>

        <div>
          <p className="max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
            {description}
          </p>

          {techStack.length > 0 && (
            <ul
              aria-label="Technology stack"
              className="mt-4 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"
            >
              {techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <Link
              to={`/projects/${slug}`}
              className="inline-flex min-h-11 items-center gap-2 font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              aria-label={`Read the ${title} case study`}
            >
              View case study
              <ArrowUpRight aria-hidden="true" size={16} />
            </Link>

            {githubUrl && (
              <a
                href={githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Source code
                <span className="sr-only"> for {title} (opens in a new tab)</span>
              </a>
            )}

            {demoUrl && (
              <a
                href={demoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                Live site
                <span className="sr-only"> for {title} (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
