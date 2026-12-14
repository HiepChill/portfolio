import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <main
      aria-labelledby="not-found-title"
      className="flex min-h-screen items-center bg-background px-6 py-16 text-foreground"
    >
      <div className="mx-auto w-full max-w-5xl border-y border-border py-12 sm:py-16">
        <p className="text-xs font-medium uppercase tracking-[0.18em] text-muted-foreground">
          Error 404
        </p>

        <div className="mt-8 grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-end md:gap-12">
          <h1
            id="not-found-title"
            className="text-5xl font-medium leading-none tracking-tight sm:text-7xl"
          >
            Page not found.
          </h1>

          <div>
            <p className="max-w-md leading-7 text-muted-foreground">
              The page may have moved, or the address may be incorrect.
            </p>
            <Link
              to="/"
              className="mt-7 inline-flex min-h-11 items-center gap-2 border-b border-border text-sm font-medium text-foreground transition-colors hover:border-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-4 focus-visible:ring-offset-background"
            >
              <ArrowLeft aria-hidden="true" size={16} />
              Return home
            </Link>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
