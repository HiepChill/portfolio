import { motion } from "framer-motion";
import { ArrowUpRight, Clock } from "lucide-react";
import { Link } from "react-router-dom";
import { itemVariants } from "./ui/SectionWrapper";

interface BlogCardProps {
  title: string;
  excerpt: string;
  date: string;
  readingTime: string;
  slug: string;
  tags?: readonly string[];
}

export const BlogCard = ({
  title,
  excerpt,
  date,
  readingTime,
  slug,
  tags = [],
}: BlogCardProps) => {
  return (
    <motion.article
      variants={itemVariants}
      className="group glass rounded-xl p-6 glass-hover"
    >
      {/* Meta info */}
      <div className="flex items-center gap-4 text-sm text-muted-foreground mb-3">
        <time>{date}</time>
        <span className="flex items-center gap-1">
          <Clock size={14} />
          {readingTime}
        </span>
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-foreground group-hover:text-primary transition-colors mb-3">
        {title}
      </h3>

      {/* Excerpt */}
      <p className="text-muted-foreground text-sm mb-4 line-clamp-2">
        {excerpt}
      </p>

      {/* Tags */}
      {tags.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {tags.map((tag) => (
            <span
              key={tag}
              className="px-2 py-0.5 text-xs rounded-full bg-primary/10 text-primary"
            >
              {tag}
            </span>
          ))}
        </div>
      )}

      {/* Read More */}
      <Link
        to={`/blog/${slug}`}
        className="inline-flex items-center gap-2 text-sm text-primary hover:text-accent transition-colors group/link"
      >
        Read Article
        <ArrowUpRight 
          size={16} 
          className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform" 
        />
      </Link>
    </motion.article>
  );
};
