import { motion } from "framer-motion";
import { SectionWrapper, itemVariants } from "../ui/SectionWrapper";
import { BlogCard } from "../BlogCard";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { BLOG } from "@/constants/content";

export const BlogSection = () => {
  return (
    <SectionWrapper id="blog">
      <motion.span
        variants={itemVariants}
        className="text-primary text-xs sm:text-sm font-medium tracking-wider uppercase mb-3 sm:mb-4 block"
      >
        {BLOG.LABEL}
      </motion.span>
      
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8 sm:mb-12">
        <motion.h2
          variants={itemVariants}
          className="text-2xl sm:text-3xl md:text-4xl font-bold text-foreground"
        >
          {BLOG.TITLE}
        </motion.h2>
        
        <motion.div variants={itemVariants}>
          <Link
            to="/blog"
            className="inline-flex items-center gap-2 text-sm sm:text-base text-primary hover:text-accent transition-colors group py-2"
          >
            {BLOG.VIEW_ALL}
            <ArrowRight 
              size={18} 
              className="group-hover:translate-x-1 transition-transform" 
            />
          </Link>
        </motion.div>
      </div>

      {/* Responsive Blog Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {BLOG.POSTS.map((post) => (
          <BlogCard key={post.slug} {...post} />
        ))}
      </div>
    </SectionWrapper>
  );
};
