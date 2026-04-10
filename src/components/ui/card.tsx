import type { HTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type CardProps = HTMLAttributes<HTMLDivElement>;

export function Card({ className, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "rounded-[1.4rem] border border-line bg-background-elevated shadow-[0_14px_28px_rgba(17,26,42,0.045)]",
        className,
      )}
      {...props}
    />
  );
}

type SlotProps = {
  children: ReactNode;
  className?: string;
};

export function CardHeader({ children, className }: SlotProps) {
  return <div className={cn("px-6 pt-6", className)}>{children}</div>;
}

export function CardTitle({ children, className }: SlotProps) {
  return (
    <h2
      className={cn(
        "text-[1.4rem] font-semibold leading-tight text-foreground md:text-[1.55rem]",
        className,
      )}
    >
      {children}
    </h2>
  );
}

export function CardDescription({ children, className }: SlotProps) {
  return <p className={cn("mt-3 text-sm leading-7 text-muted", className)}>{children}</p>;
}

export function CardContent({ children, className }: SlotProps) {
  return <div className={cn("px-6 py-6", className)}>{children}</div>;
}
