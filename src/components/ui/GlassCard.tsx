import { cn } from "@/lib/utils";
import { motion, HTMLMotionProps } from "framer-motion";

interface GlassCardProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: boolean;
}

export const GlassCard = ({ 
  children, 
  className, 
  hover = true,
  glow = false,
  ...props 
}: GlassCardProps) => {
  return (
    <motion.div
      className={cn(
        "glass rounded-xl p-6",
        hover && "glass-hover",
        glow && "glow-sm",
        className
      )}
      {...props}
    >
      {children}
    </motion.div>
  );
};
