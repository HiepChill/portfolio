import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import ReactMarkdown from "react-markdown";
import { Link, useParams } from "react-router-dom";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getProject } from "@/lib/content";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background";

const ProjectPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const project = slug ? getProject(slug) : undefined;

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-background px-6 text-foreground">
        <div className="max-w-md text-center">
          <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
            404 / Project
          </p>
          <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
            Project not found
          </h1>
          <p className="mt-4 leading-7 text-muted-foreground">
            The project may have moved or is no longer available.
          </p>
          <Link
            to="/#projects"
            className={`mt-7 inline-flex min-h-11 items-center gap-2 border-b border-border text-sm font-medium text-foreground transition-colors hover:border-foreground ${focusStyles}`}
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to projects
          </Link>
        </div>
      </main>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
      <main className="px-4 pb-16 pt-24 sm:px-6 sm:pb-24 sm:pt-28 lg:px-8">
        <article className="mx-auto max-w-5xl">
          <Link
            to="/#projects"
            className={`inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground ${focusStyles}`}
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to projects
          </Link>

          <header className="grid gap-8 border-b border-border pb-12 pt-10 md:grid-cols-[minmax(0,1.25fr)_minmax(16rem,0.75fr)] md:gap-12 md:pb-16 md:pt-14">
            <div>
              <p className="mb-4 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Case study
              </p>
              <h1 className="max-w-3xl text-4xl font-medium leading-tight tracking-tight sm:text-5xl lg:text-6xl">
                {project.title}
              </h1>
            </div>

            <div className="flex flex-col justify-end">
              <p className="text-base leading-7 text-muted-foreground sm:text-lg">
                {project.description}
              </p>

              {(project.githubUrl || project.demoUrl) && (
                <nav aria-label="Project links" className="mt-7 flex flex-wrap gap-3">
                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center gap-2 border border-border px-4 text-sm font-medium text-foreground transition-colors hover:bg-muted ${focusStyles}`}
                    >
                      <Github aria-hidden="true" size={17} />
                      View code
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                  {project.demoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-11 items-center gap-2 bg-foreground px-4 text-sm font-medium text-background transition-opacity hover:opacity-80 ${focusStyles}`}
                    >
                      <ExternalLink aria-hidden="true" size={17} />
                      Live site
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  )}
                </nav>
              )}
            </div>
          </header>

          <section
            aria-labelledby="stack-heading"
            className="grid gap-5 border-b border-border py-10 md:grid-cols-[12rem_1fr] md:py-12"
          >
            <h2
              id="stack-heading"
              className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
            >
              Technology
            </h2>
            <ul className="flex flex-wrap gap-x-6 gap-y-3 text-sm text-foreground">
              {project.techStack.map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
            </ul>
          </section>

          <section
            aria-labelledby="overview-heading"
            className="grid gap-7 border-b border-border py-10 md:grid-cols-[12rem_1fr] md:py-16"
          >
            <h2
              id="overview-heading"
              className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
            >
              Overview
            </h2>
            <div
              className="prose prose-sm max-w-none text-muted-foreground sm:prose-base
                prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-foreground
                prose-p:leading-7 prose-p:text-muted-foreground
                prose-a:text-foreground prose-a:underline prose-a:underline-offset-4
                prose-strong:text-foreground
                prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-foreground
                prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:text-foreground
                prose-li:text-muted-foreground"
            >
              <ReactMarkdown>{project.content}</ReactMarkdown>
            </div>
          </section>

          {project.features.length > 0 && (
            <section
              aria-labelledby="features-heading"
              className="grid gap-7 py-10 md:grid-cols-[12rem_1fr] md:py-16"
            >
              <h2
                id="features-heading"
                className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground"
              >
                Key features
              </h2>
              <ol className="border-t border-border">
                {project.features.map((feature, index) => (
                  <li
                    key={feature}
                    className="grid grid-cols-[2rem_1fr] gap-4 border-b border-border py-4 text-sm leading-7 text-muted-foreground sm:text-base"
                  >
                    <span aria-hidden="true" className="text-xs tabular-nums text-muted-foreground">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span>{feature}</span>
                  </li>
                ))}
              </ol>
            </section>
          )}
        </article>
      </main>
      <Footer />
      <BackToTop />
    </div>
  );
};

export default ProjectPage;
