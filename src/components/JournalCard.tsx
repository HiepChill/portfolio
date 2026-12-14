import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import type { JournalPost } from "@/lib/content";

interface JournalCardProps {
  post: JournalPost;
  index?: number;
}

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

const resolvePublicImage = (source: string) => {
  if (/^(?:[a-z][a-z\d+.-]*:|\/\/|#)/i.test(source)) return source;

  const relativePath = source
    .replace(/^\/+/, "")
    .replace(/^(?:\.\/)+/, "")
    .replace(/^(?:\.\.\/)+/, "");

  return `${getPublicBasePath()}${relativePath}`;
};

export const JournalCard = ({ post, index }: JournalCardProps) => {
  const titleId = `journal-${post.slug}-title`;
  const metadata = (
    <p className="mb-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs uppercase tracking-[0.16em] text-muted-foreground">
      {index !== undefined && (
        <span aria-hidden="true" className="tabular-nums">
          {String(index + 1).padStart(2, "0")}
        </span>
      )}
      <time dateTime={post.publishedAt}>{post.displayDate}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingTime}</span>
      {post.draft && <span className="text-primary">Draft preview</span>}
    </p>
  );
  const summary = (
    <div>
      <h2
        id={titleId}
        className="max-w-2xl text-2xl font-medium leading-tight tracking-tight text-foreground sm:text-3xl"
      >
        <Link
          to={`/journal/${post.slug}`}
          className={`decoration-border underline-offset-[0.18em] transition-colors hover:text-primary focus-visible:underline ${focusStyles}`}
        >
          {post.title}
        </Link>
      </h2>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-muted-foreground sm:text-base">
        {post.excerpt}
      </p>

      {post.tags.length > 0 && (
        <ul
          aria-label="Topics"
          className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-xs text-muted-foreground"
        >
          {post.tags.map((tag) => (
            <li key={tag}>#{tag}</li>
          ))}
        </ul>
      )}

      <Link
        to={`/journal/${post.slug}`}
        className={`mt-6 inline-flex min-h-11 items-center gap-2 text-sm font-medium text-foreground underline decoration-border underline-offset-4 transition-colors hover:decoration-foreground ${focusStyles}`}
        aria-label={`Read “${post.title}”`}
      >
        Read entry
        <ArrowUpRight aria-hidden="true" size={16} />
      </Link>
    </div>
  );

  return (
    <article
      aria-labelledby={titleId}
      className="group border-t border-border py-8 sm:py-10"
    >
      <div
        className={`grid gap-7 ${
          post.cover
            ? "md:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] md:gap-12"
            : "md:grid-cols-[minmax(10rem,0.38fr)_minmax(0,1fr)] md:gap-12"
        }`}
      >
        {post.cover ? (
          <div className="flex flex-col">
            {metadata}
            {summary}
          </div>
        ) : (
          <>
            <div>{metadata}</div>
            {summary}
          </>
        )}

        {post.cover && (
          <Link
            to={`/journal/${post.slug}`}
            tabIndex={-1}
            aria-hidden="true"
            className="block self-start overflow-hidden bg-muted"
          >
            <img
              src={resolvePublicImage(post.cover)}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[16/10] h-full w-full object-cover opacity-90 grayscale transition duration-300 group-hover:opacity-100 group-hover:grayscale-0 motion-reduce:transition-none"
            />
          </Link>
        )}
      </div>
    </article>
  );
};
