import * as React from "react";
import { cn } from "@/lib/utils";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = "primary", size = "md", ...props }, ref) => {
    const variants = {
      primary: "bg-brand-black text-brand-white hover:bg-brand-gold transition-colors duration-300",
      secondary: "bg-brand-gold text-brand-white hover:bg-brand-gold-light transition-colors duration-300",
      outline: "border-2 border-brand-charcoal text-brand-charcoal hover:bg-brand-charcoal hover:text-brand-white transition-all duration-300",
      ghost: "text-brand-charcoal hover:bg-brand-beige transition-colors duration-300",
    };

    const sizes = {
      sm: "px-4 py-2 text-sm",
      md: "px-6 py-3 text-base font-medium",
      lg: "px-8 py-4 text-lg font-semibold tracking-wide",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center rounded-none uppercase tracking-widest disabled:opacity-50 disabled:pointer-events-none",
          variants[variant],
          sizes[size],
          className
        )}
        {...props}
      />
    );
  }
);

Button.displayName = "Button";

export { Button };
