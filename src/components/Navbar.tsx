import { useEffect, useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { Menu, X } from "lucide-react";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { cn } from "@/lib/utils";
import { NAVBAR } from "@/constants/content";

const linkClassName =
  "rounded-sm text-sm font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none";

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname, location.hash]);

  const handleNavClick = (href: string) => {
    setIsMobileMenuOpen(false);

    if (href.startsWith("/#") && location.pathname === "/") {
      const sectionId = href.replace("/#", "");
      document.getElementById(sectionId)?.scrollIntoView({
        behavior: shouldReduceMotion ? "auto" : "smooth",
      });
    }
  };

  return (
    <motion.nav
      aria-label="Primary navigation"
      initial={shouldReduceMotion ? false : { opacity: 0, y: -12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: shouldReduceMotion ? 0 : 0.35 }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-colors duration-200 motion-reduce:transition-none",
        isScrolled
          ? "border-border bg-background"
          : "border-transparent bg-background"
      )}
    >
      <div className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-5 sm:px-8 lg:h-20 lg:px-12">
        <Link
          to="/"
          className="rounded-sm text-base font-semibold tracking-[-0.02em] text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background motion-reduce:transition-none sm:text-lg"
        >
          {NAVBAR.BRAND_NAME}
        </Link>

        <div className="hidden items-center gap-7 md:flex lg:gap-9">
          {NAVBAR.LINKS.map((link) => (
            <Link
              key={link.href}
              to={link.href}
              onClick={() => handleNavClick(link.href)}
              className={linkClassName}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild>
            <button
              type="button"
              className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none md:hidden"
              aria-label={NAVBAR.A11Y.OPEN_MENU}
            >
              <Menu aria-hidden="true" size={22} />
            </button>
          </SheetTrigger>

          <SheetContent
            side="right"
            className="flex w-full flex-col border-border bg-background p-0 shadow-none motion-reduce:transition-none motion-reduce:data-[state=closed]:animate-none motion-reduce:data-[state=open]:animate-none sm:max-w-sm [&>button]:hidden"
          >
            <SheetTitle className="sr-only">Primary navigation</SheetTitle>

            <div className="flex h-16 items-center justify-between border-b border-border px-5">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="rounded-sm text-base font-semibold tracking-[-0.02em] text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
              >
                {NAVBAR.BRAND_NAME}
              </Link>

              <SheetClose asChild>
                <button
                  type="button"
                  className="flex min-h-11 min-w-11 items-center justify-center rounded-sm text-foreground transition-colors hover:bg-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background motion-reduce:transition-none"
                  aria-label={NAVBAR.A11Y.CLOSE_MENU}
                >
                  <X aria-hidden="true" size={22} />
                </button>
              </SheetClose>
            </div>

            <div className="flex flex-1 flex-col px-5 pb-8 pt-8">
              <nav className="flex flex-col" aria-label="Mobile navigation">
                {NAVBAR.LINKS.map((link) => (
                  <Link
                    key={link.href}
                    to={link.href}
                    onClick={() => handleNavClick(link.href)}
                    className="border-b border-border py-5 text-2xl font-medium tracking-[-0.03em] text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary motion-reduce:transition-none"
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              <p className="mt-auto border-t border-border pt-6 text-sm leading-6 text-muted-foreground">
                {NAVBAR.MOBILE_FOOTER}
              </p>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </motion.nav>
  );
};
