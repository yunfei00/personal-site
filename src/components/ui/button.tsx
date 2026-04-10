import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

const variantClasses = {
  primary:
    "border border-accent bg-accent text-white shadow-[0_10px_24px_rgba(24,49,75,0.12)] hover:bg-accent-strong",
  secondary:
    "border border-line bg-background-elevated text-foreground hover:border-accent hover:text-accent",
  ghost: "border border-transparent bg-transparent text-foreground hover:bg-accent-soft",
} as const;

const sizeClasses = {
  md: "h-11 px-5 text-sm",
  lg: "h-12 px-6 text-base",
} as const;

type ButtonProps = {
  children: ReactNode;
  className?: string;
  href?: string;
  rel?: string;
  size?: keyof typeof sizeClasses;
  target?: string;
  variant?: keyof typeof variantClasses;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children">;

export function Button({
  children,
  className,
  href,
  rel,
  size = "md",
  target,
  type = "button",
  variant = "primary",
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex items-center justify-center rounded-xl font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent/30",
    variantClasses[variant],
    sizeClasses[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes} rel={rel} target={target}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} type={type} {...props}>
      {children}
    </button>
  );
}
