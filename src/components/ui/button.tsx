import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline" | "glass" | "accent";
  size?: "sm" | "md" | "lg";
  href?: string;
  external?: boolean;
}

export const Button: React.FC<ButtonProps> = ({
  className,
  variant = "primary",
  size = "md",
  href,
  external,
  children,
  ...props
}) => {
  const variants = {
    primary: "bg-brand text-white shadow-sm hover:bg-brand-hover hover:shadow-md transition-all",
    secondary: "border border-brand/35 bg-white text-brand hover:border-brand hover:bg-brand hover:text-white transition-all",
    ghost: "text-charcoal hover:bg-paper transition-colors",
    outline: "border border-white/80 bg-transparent text-white hover:bg-white hover:text-green transition-colors",
    glass: "glass-button text-white hover:bg-brand-hover transition-colors",
    accent: "bg-gold text-[#2b2110] shadow-sm hover:brightness-95 hover:shadow-md transition-all",
  };
  const sizes = {
    sm: "h-10 px-4 text-sm",
    md: "h-11 px-6 text-sm",
    lg: "h-12 px-7 text-base",
  };

  const classes = cn(
    "btn-anim inline-flex items-center justify-center gap-2 rounded-[var(--radius-control)] font-semibold transition-all duration-200 disabled:pointer-events-none disabled:opacity-50",
    variants[variant],
    sizes[size],
    className
  );

  if (href) {
    return (
      <a
        href={href}
        target={external ? "_blank" : undefined}
        rel={external ? "noopener noreferrer" : undefined}
        className={classes}
      >
        {children}
      </a>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
};

export default Button;
