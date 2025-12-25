import { motion } from "framer-motion";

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
          © {new Date().getFullYear()} Portfolio. All rights reserved.
        </p>
        <p className="text-xs sm:text-sm text-muted-foreground text-center sm:text-right">
          Built with React & Tailwind CSS
        </p>
      </div>
    </motion.footer>
  );
};
