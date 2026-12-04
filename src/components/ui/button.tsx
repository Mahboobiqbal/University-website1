import * as React from "react";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "ghost" | "outline";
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
    primary: "bg-brand text-white hover:bg-brand-hover transition-colors",
    secondary: "border border-brand bg-transparent text-brand hover:bg-brand hover:text-white transition-colors",
    ghost: "text-charcoal hover:bg-paper transition-colors",
    outline: "border border-white/80 bg-transparent text-white hover:bg-white hover:text-green transition-colors",
  };
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-6 text-base",
    lg: "h-[52px] px-8 text-base",
  };

  const classes = cn(
    "btn-anim inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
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
