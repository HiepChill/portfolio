import { FOOTER } from "@/constants/content";

export const Footer = () => {
  return (
    <footer className="border-t border-border py-10 sm:py-12">
      <div className="mx-auto flex max-w-[1080px] flex-col gap-2 px-5 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12">
        <p className="text-sm leading-6 text-muted-foreground">
          © {new Date().getFullYear()} {FOOTER.COPYRIGHT}
        </p>
        <p className="text-sm leading-6 text-muted-foreground">
          {FOOTER.BUILT_WITH}
        </p>
      </div>
    </footer>
  );
};
