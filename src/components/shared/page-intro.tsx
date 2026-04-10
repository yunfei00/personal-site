import type { ReactNode } from "react";
import { Container } from "@/components/layout/container";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

type PageIntroProps = {
  aside?: ReactNode;
  className?: string;
  description: string;
  eyebrow: string;
  title: string;
};

export function PageIntro({
  aside,
  className,
  description,
  eyebrow,
  title,
}: PageIntroProps) {
  return (
    <section className={cn("pt-16 pb-6 md:pt-24 md:pb-8", className)}>
      <Container>
        <div
          className={cn(
            "grid gap-8",
            aside ? "xl:grid-cols-[minmax(0,1fr)_20rem] xl:items-start" : undefined,
          )}
        >
          <div className="space-y-5">
            <Badge tone="default" className="text-soft">
              {eyebrow}
            </Badge>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
              {title}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-muted">{description}</p>
          </div>
          {aside}
        </div>
      </Container>
    </section>
  );
}
