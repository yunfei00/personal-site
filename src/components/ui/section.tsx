import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { Badge } from "./badge";

type SectionProps = {
  actions?: ReactNode;
  children: ReactNode;
  className?: string;
  description?: string;
  eyebrow?: string;
  size?: "default" | "compact";
  title?: string;
};

export function Section({
  actions,
  children,
  className,
  description,
  eyebrow,
  size = "default",
  title,
}: SectionProps) {
  const spacing = size === "compact" ? "py-12 md:py-16" : "py-16 md:py-20";

  return (
    <section className={cn(spacing, className)}>
      <Container>
        {eyebrow || title || description || actions ? (
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div className="max-w-3xl space-y-4">
              {eyebrow ? (
                <Badge tone="default" className="text-soft">
                  {eyebrow}
                </Badge>
              ) : null}
              {title ? (
                <h2 className="max-w-4xl text-3xl font-semibold leading-tight md:text-4xl">
                  {title}
                </h2>
              ) : null}
              {description ? (
                <p className="max-w-3xl text-base leading-8 text-muted md:text-lg">
                  {description}
                </p>
              ) : null}
            </div>
            {actions ? <div className="shrink-0">{actions}</div> : null}
          </div>
        ) : null}
        <div className={cn(eyebrow || title || description || actions ? "mt-10 md:mt-12" : undefined)}>
          {children}
        </div>
      </Container>
    </section>
  );
}
