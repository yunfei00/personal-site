import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

const toneClasses = {
  accent: "border-accent/12 bg-accent-soft text-accent",
  default: "border-line bg-background-elevated text-muted",
  muted: "border-line bg-background text-foreground",
} as const;

type BadgeProps = {
  children: ReactNode;
  className?: string;
  tone?: keyof typeof toneClasses;
};

export function Badge({
  children,
  className,
  tone = "default",
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-xl border px-3 py-1.5 text-[11px] font-medium tracking-[0.12em]",
        toneClasses[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
