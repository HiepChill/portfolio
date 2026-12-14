import { useEffect } from "react";
import { BackToTop } from "@/components/BackToTop";
import { Footer } from "@/components/Footer";
import { JournalCard } from "@/components/JournalCard";
import { Navbar } from "@/components/Navbar";
import { journalPosts } from "@/lib/content";

const JournalPage = () => {
  useEffect(() => {
    const previousTitle = document.title;
    document.title = "Journal — Andrew Chu";
    window.scrollTo({ top: 0, behavior: "auto" });

    return () => {
      document.title = previousTitle;
    };
  }, []);

  return (
    <div className="min-h-screen bg-background text-foreground">
      <a
        href="#journal-content"
        className="fixed left-4 top-4 z-[100] -translate-y-24 bg-foreground px-4 py-3 text-sm font-medium text-background transition-transform focus:translate-y-0"
      >
        Skip to journal
      </a>

      <Navbar />

      <main
        id="journal-content"
        className="px-5 pb-20 pt-28 sm:px-8 sm:pb-28 sm:pt-36 lg:px-12"
      >
        <div className="mx-auto max-w-[1080px]">
          <header className="grid gap-7 border-b border-border pb-12 sm:pb-16 md:grid-cols-[minmax(0,1.1fr)_minmax(16rem,0.9fr)] md:items-end md:gap-12">
            <div>
              <p className="section-kicker mb-5">Journal / Field notes</p>
              <h1 className="max-w-3xl text-5xl font-medium leading-[0.98] tracking-[-0.045em] sm:text-6xl lg:text-7xl">
                Notes from the work.
              </h1>
            </div>

            <div className="md:pb-1">
              <p className="max-w-xl text-base leading-7 text-muted-foreground sm:text-lg sm:leading-8">
                Essays, experiments, and practical observations on data, AI,
                product systems, and the decisions behind them.
              </p>
              <p className="mt-5 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                {journalPosts.length === 0
                  ? "No published entries"
                  : `${journalPosts.length} ${
                      journalPosts.length === 1 ? "entry" : "entries"
                    }`}
              </p>
            </div>
          </header>

          {journalPosts.length > 0 ? (
            <section aria-labelledby="entries-heading" className="pt-4">
              <h2 id="entries-heading" className="sr-only">
                Journal entries
              </h2>
              {journalPosts.map((post, index) => (
                <JournalCard key={post.slug} post={post} index={index} />
              ))}
            </section>
          ) : (
            <section
              aria-labelledby="empty-heading"
              className="border-b border-border py-16 sm:py-24"
            >
              <p className="mb-4 text-xs uppercase tracking-[0.16em] text-muted-foreground">
                00 / Journal
              </p>
              <h2
                id="empty-heading"
                className="text-2xl font-medium tracking-tight sm:text-3xl"
              >
                The first entry is taking shape.
              </h2>
              <p className="mt-4 max-w-lg leading-7 text-muted-foreground">
                New field notes will appear here as they are published.
              </p>
            </section>
          )}
        </div>
      </main>

      <Footer />
      <BackToTop />
    </div>
  );
};

export default JournalPage;
