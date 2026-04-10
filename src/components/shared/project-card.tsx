import type { Project } from "@/content/projects";
import { Button } from "@/components/ui/button";
import { BulletList } from "@/components/ui/bullet-list";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { TagList } from "@/components/ui/tag-list";

type ProjectCardProps = {
  compact?: boolean;
  project: Project;
};

export function ProjectCard({ compact = false, project }: ProjectCardProps) {
  return (
    <Card className="flex h-full flex-col">
      <CardHeader className="space-y-4">
        <div className="flex flex-wrap gap-2">
          <Badge tone="accent">{project.status}</Badge>
          <Badge>{project.kind}</Badge>
        </div>
        <div className="space-y-3">
          <CardTitle>{project.title}</CardTitle>
          <p className="text-sm leading-7 text-muted">{project.tagline}</p>
        </div>
      </CardHeader>
      <CardContent className="flex flex-1 flex-col gap-6">
        <p className="text-[15px] leading-7 text-foreground">{project.summary}</p>

        {!compact ? (
          <div className="grid gap-3 sm:grid-cols-2">
            {project.facts.slice(0, 2).map((fact) => (
              <div
                key={fact.label}
                className="rounded-[1rem] border border-line bg-background px-4 py-4"
              >
                <p className="text-xs font-medium tracking-[0.12em] text-soft">
                  {fact.label}
                </p>
                <p className="mt-2 text-sm leading-7 text-foreground">{fact.value}</p>
              </div>
            ))}
          </div>
        ) : null}

        <BulletList
          items={project.highlights.slice(0, compact ? 2 : 3)}
          className="space-y-2"
        />

        <TagList items={project.stack.slice(0, compact ? 4 : project.stack.length)} />

        <div className="mt-auto pt-2">
          <Button href={`/projects/${project.slug}`} variant="secondary">
            查看项目拆解
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
