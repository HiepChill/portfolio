import { ButtonHTMLAttributes, forwardRef } from "react";
import { cn } from "@/lib/utils";

interface GradientButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline";
  size?: "sm" | "md" | "lg";
  children: React.ReactNode;
}

export const GradientButton = forwardRef<HTMLButtonElement, GradientButtonProps>(
  ({ className, variant = "primary", size = "md", children, ...props }, ref) => {
    const variants = {
      primary:
        "border border-primary bg-primary text-primary-foreground hover:bg-primary/90",
      secondary:
        "border border-border bg-secondary text-secondary-foreground hover:border-foreground/20 hover:bg-secondary/80",
      outline:
        "border border-border bg-transparent text-foreground hover:border-foreground/40 hover:bg-secondary/50",
    };

    const sizes = {
      sm: "min-h-10 px-4 py-2 text-sm",
      md: "min-h-11 px-5 py-2.5 text-sm",
      lg: "min-h-12 px-6 py-3 text-base",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 rounded-md font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50 motion-reduce:transition-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      >
        {children}
      </button>
    );
  }
);

GradientButton.displayName = "GradientButton";
