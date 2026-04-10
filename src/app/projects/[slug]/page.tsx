import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container } from "@/components/layout/container";
import { Badge } from "@/components/ui/badge";
import { BulletList } from "@/components/ui/bullet-list";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { FactGrid } from "@/components/ui/fact-grid";
import { TagList } from "@/components/ui/tag-list";
import { getProjectBySlug, projects } from "@/content/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return projects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "项目不存在",
    };
  }

  return {
    title: project.title,
    description: project.summary,
  };
}

export default async function ProjectDetailPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <div className="py-16 md:py-24">
      <Container className="space-y-12">
        <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
          <div className="space-y-6">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-accent"
            >
              ← 返回项目总览
            </Link>

            <div className="flex flex-wrap gap-2">
              <Badge tone="accent">{project.status}</Badge>
              <Badge>{project.kind}</Badge>
            </div>

            <div className="space-y-4">
              <h1 className="max-w-4xl text-4xl font-semibold leading-tight md:text-5xl">
                {project.title}
              </h1>
              <p className="max-w-3xl text-lg leading-8 text-foreground">
                {project.tagline}
              </p>
              <p className="max-w-3xl text-base leading-8 text-muted">
                {project.summary}
              </p>
            </div>
          </div>

          <Card>
            <CardHeader>
              <CardTitle>阅读提示</CardTitle>
              <CardDescription>
                先看项目属性和结构重点，再看叙述部分。这样更容易理解它为什么值得被放进这个网站。
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-0 divide-y divide-line">
              {project.facts.map((fact) => (
                <div key={fact.label} className="py-4 first:pt-0 last:pb-0">
                  <p className="text-xs font-medium tracking-[0.12em] text-soft">
                    {fact.label}
                  </p>
                  <p className="mt-2 text-sm leading-7 text-foreground">{fact.value}</p>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>

        <FactGrid items={project.facts} />

        <section className="space-y-5">
          <div className="space-y-3">
            <h2 className="text-2xl font-semibold leading-tight md:text-3xl">
              适合继续补充的材料
            </h2>
            <p className="text-base leading-8 text-muted">
              页面已经留出了界面截图、结构图和流程图的位置。当前先把每类材料应该承担的说明任务定义清楚，后续补充时会更自然。
            </p>
          </div>
          <div className="grid gap-5 lg:grid-cols-2">
            {project.artifacts.map((artifact) => (
              <Card key={artifact.title}>
                <CardHeader className="space-y-4">
                  <Badge tone="accent">后续展示位</Badge>
                  <div className="space-y-3">
                    <CardTitle>{artifact.title}</CardTitle>
                    <CardDescription>{artifact.description}</CardDescription>
                  </div>
                </CardHeader>
                <CardContent className="pt-0">
                  <BulletList items={artifact.items} />
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="space-y-6">
            {project.sections.map((section) => (
              <Card key={section.title}>
                <CardHeader>
                  <CardTitle>{section.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4 text-sm leading-7 text-muted">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>系统模块</CardTitle>
                <CardDescription>先把结构关系理清，再去补界面和图示会更有效。</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <BulletList items={project.systemModules} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>工程关注</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <BulletList items={project.capabilities} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>当前亮点</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <BulletList items={project.highlights} />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>技术关键词</CardTitle>
                <CardDescription>用来快速定位项目重心，而不是替代项目叙述。</CardDescription>
              </CardHeader>
              <CardContent className="pt-0">
                <TagList items={project.stack} />
              </CardContent>
            </Card>

            {project.note ? (
              <Card className="border-accent/15">
                <CardHeader>
                  <CardTitle>说明</CardTitle>
                </CardHeader>
                <CardContent className="pt-0 text-sm leading-7 text-muted">
                  <p>{project.note}</p>
                </CardContent>
              </Card>
            ) : null}
          </div>
        </div>

        <Card className="grid gap-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <CardHeader className="pb-0">
            <CardTitle>继续阅读</CardTitle>
            <CardDescription>
              项目页负责展开事实，关于页负责说明这个网站的技术取向；两者放在一起，才能构成完整叙述。
            </CardDescription>
          </CardHeader>
          <CardContent className="flex flex-wrap gap-3 pt-0 md:justify-self-end">
            <Button href="/projects" variant="secondary">
              返回项目页
            </Button>
            <Button href="/about">查看关于页</Button>
          </CardContent>
        </Card>
      </Container>
    </div>
  );
}
