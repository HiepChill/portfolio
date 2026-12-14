import { Children, isValidElement, useEffect } from "react";
import { ArrowLeft } from "lucide-react";
import ReactMarkdown, { type Components } from "react-markdown";
import { Link, useParams } from "react-router-dom";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getJournalPost } from "@/lib/content";

const focusStyles =
  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background";

const getPublicBasePath = () => {
  const configuredBase = import.meta.env.BASE_URL;

  if (configuredBase && configuredBase !== "./") {
    return configuredBase.endsWith("/") ? configuredBase : `${configuredBase}/`;
  }

  if (typeof document === "undefined") return "/";

  const moduleScript = Array.from(document.scripts).find(
    (script) => script.type === "module" && script.src,
  );

  if (moduleScript) {
    const pathname = new URL(moduleScript.src).pathname;
    const assetsMarker = pathname.lastIndexOf("/assets/");
    const sourceMarker = pathname.lastIndexOf("/src/");
    const marker = assetsMarker >= 0 ? assetsMarker : sourceMarker;

    if (marker >= 0) return `${pathname.slice(0, marker + 1)}`;
  }

  return "/";
};

const resolvePublicImage = (source?: string) => {
  if (!source || /^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(source)) {
    return source;
  }

  const relativePath = source
    .replace(/^\/+/, "")
    .replace(/^(?:\.\/)+/, "")
    .replace(/^(?:\.\.\/)+/, "");

  return `${getPublicBasePath()}${relativePath}`;
};

const MarkdownImage: NonNullable<Components["img"]> = ({
  node: _node,
  src,
  alt,
  title,
  ...props
}) => (
  <img
    {...props}
    src={resolvePublicImage(src)}
    alt={alt ?? ""}
    title={title ?? undefined}
    loading="lazy"
    decoding="async"
    className="m-0 h-auto w-full bg-muted object-cover"
  />
);

const MarkdownParagraph: NonNullable<Components["p"]> = ({
  node: _node,
  children,
  ...props
}) => {
  const childArray = Children.toArray(children);
  const onlyChild = childArray.length === 1 ? childArray[0] : undefined;

  if (
    isValidElement<{ title?: string }>(onlyChild) &&
    onlyChild.type === MarkdownImage
  ) {
    const caption = onlyChild.props.title;

    return (
      <figure className="not-prose my-10 sm:my-12">
        {onlyChild}
        {caption && (
          <figcaption className="mt-3 border-l border-border pl-3 text-sm leading-6 text-muted-foreground">
            {caption}
          </figcaption>
        )}
      </figure>
    );
  }

  return <p {...props}>{children}</p>;
};

const markdownComponents: Components = {
  img: MarkdownImage,
  p: MarkdownParagraph,
  a: ({ node: _node, href, children, ...props }) => {
    const isExternal = Boolean(href && /^(?:https?:)?\/\//i.test(href));
    const internalRoute = href?.match(
      /^(?:#)?(\/(?:journal(?:\/[a-z0-9-]+)?|projects\/[a-z0-9-]+))\/?$/i,
    );

    if (internalRoute) {
      return (
        <Link to={internalRoute[1]} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a
        {...props}
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noopener noreferrer" : undefined}
      >
        {children}
        {isExternal && <span className="sr-only"> (opens in a new tab)</span>}
      </a>
    );
  },
};

const JournalPostPage = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getJournalPost(slug) : undefined;

  useEffect(() => {
    const previousTitle = document.title;
    document.title = post ? `${post.title} — Andrew Chu` : "Journal — Andrew Chu";
    window.scrollTo({ top: 0, behavior: "auto" });

    return () => {
      document.title = previousTitle;
    };
  }, [post]);

  if (!post) {
    return (
      <div className="min-h-screen bg-background text-foreground">
        <Navbar />
        <main className="flex min-h-[calc(100vh-5rem)] items-center justify-center px-5 py-28 sm:px-8">
          <div className="max-w-md text-center">
            <p className="mb-3 text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
              404 / Journal
            </p>
            <h1 className="text-3xl font-medium tracking-tight sm:text-4xl">
              Entry not found
            </h1>
            <p className="mt-4 leading-7 text-muted-foreground">
              This entry may have moved or is no longer published.
            </p>
            <Link
              to="/journal"
              className={`mt-7 inline-flex min-h-11 items-center gap-2 border-b border-border text-sm font-medium text-foreground transition-colors hover:border-foreground ${focusStyles}`}
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Back to Journal
            </Link>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#journal-entry"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-foreground px-4 py-3 text-sm font-medium text-background transition-transform focus:translate-y-0"
      >
        Skip to entry
      </a>

      <Navbar />

      <main className="px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-28 lg:px-12">
        <article id="journal-entry" className="mx-auto max-w-[1080px]">
          <Link
            to="/journal"
            className={`inline-flex min-h-11 items-center gap-2 text-sm text-muted-foreground transition-colors hover:text-foreground ${focusStyles}`}
          >
            <ArrowLeft aria-hidden="true" size={16} />
            Back to Journal
          </Link>

          <header className="border-b border-border pb-12 pt-9 sm:pb-16 sm:pt-12">
            <p className="section-kicker mb-5">
              Journal / {post.draft ? "Draft preview" : "Entry"}
            </p>
            <h1 className="max-w-4xl text-4xl font-medium leading-[1.05] tracking-[-0.04em] sm:text-5xl lg:text-6xl">
              {post.title}
            </h1>
            <p className="mt-6 max-w-3xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
              {post.excerpt}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs uppercase tracking-[0.14em] text-muted-foreground">
              <time dateTime={post.publishedAt}>{post.displayDate}</time>
              <span aria-hidden="true">·</span>
              <span>{post.readingTime}</span>
            </div>

            {post.tags.length > 0 && (
              <ul
                aria-label="Topics"
                className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-sm text-muted-foreground"
              >
                {post.tags.map((tag) => (
                  <li key={tag}>#{tag}</li>
                ))}
              </ul>
            )}
          </header>

          {post.cover && (
            <figure className="border-b border-border py-8 sm:py-12">
              <img
                src={resolvePublicImage(post.cover)}
                alt=""
                loading="lazy"
                decoding="async"
                className="aspect-[16/9] w-full bg-muted object-cover"
              />
            </figure>
          )}

          <div className="grid gap-8 border-b border-border py-10 sm:py-16 md:grid-cols-[12rem_minmax(0,42rem)] md:gap-12">
            <aside aria-label="Entry details">
              <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
                Field note
              </p>
            </aside>

            <div
              className="prose prose-base max-w-none text-muted-foreground sm:prose-lg
                prose-headings:scroll-mt-28 prose-headings:font-medium prose-headings:tracking-tight prose-headings:text-foreground
                prose-h2:mt-14 prose-h2:text-3xl prose-h3:mt-10 prose-h3:text-2xl
                prose-p:leading-8 prose-p:text-muted-foreground
                prose-a:text-foreground prose-a:underline prose-a:decoration-border prose-a:underline-offset-4 hover:prose-a:decoration-foreground
                prose-strong:font-semibold prose-strong:text-foreground
                prose-blockquote:border-primary prose-blockquote:font-normal prose-blockquote:text-foreground
                prose-code:rounded-sm prose-code:bg-muted prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-normal prose-code:text-foreground prose-code:before:content-none prose-code:after:content-none
                prose-pre:border prose-pre:border-border prose-pre:bg-muted prose-pre:text-foreground
                prose-li:leading-7 prose-li:text-muted-foreground
                prose-hr:border-border
                prose-th:text-foreground prose-td:text-muted-foreground"
            >
              <ReactMarkdown components={markdownComponents}>
                {post.content}
              </ReactMarkdown>
            </div>
          </div>

          <footer className="py-10 sm:py-14">
            <Link
              to="/journal"
              className={`inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground ${focusStyles}`}
            >
              <ArrowLeft aria-hidden="true" size={16} />
              All journal entries
            </Link>
          </footer>
        </article>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default JournalPostPage;
