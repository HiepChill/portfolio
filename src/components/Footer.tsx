import { motion } from "framer-motion";
import { FOOTER } from "@/constants/content";

export const Footer = () => {
  return (
    <motion.footer
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: false }}
      className="py-6 sm:py-8 border-t border-border"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-4">
        <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-left">
          © {new Date().getFullYear()} {FOOTER.COPYRIGHT}
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-right">
          {FOOTER.BUILT_WITH}
        </p>
      </div>
    </motion.footer>
  );
};
