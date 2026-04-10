import { Container } from "@/components/layout/container";
import { NoteCard } from "@/components/shared/note-card";
import { ProjectCard } from "@/components/shared/project-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { featuredNotes } from "@/content/notes";
import { featuredProjects } from "@/content/projects";
import {
  homeMetrics,
  siteConfig,
  technicalDirections,
  thinkingThemes,
} from "@/content/site";

export default function Home() {
  return (
    <>
      <section className="pt-16 pb-12 md:pt-24 md:pb-16">
        <Container className="space-y-10">
          <div className="grid gap-8 xl:grid-cols-[minmax(0,1fr)_24rem] xl:items-start">
            <div className="space-y-8">
              <Badge tone="default" className="text-soft">
                {siteConfig.hero.eyebrow}
              </Badge>

              <div className="space-y-5">
                <h1 className="max-w-5xl text-4xl font-semibold leading-tight md:text-6xl">
                  {siteConfig.hero.title}
                </h1>
                <p className="max-w-3xl text-lg leading-8 text-muted md:text-xl">
                  {siteConfig.hero.description}
                </p>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {siteConfig.hero.highlights.map((item) => (
                  <div
                    key={item}
                    className="rounded-[1rem] border border-line bg-background-elevated px-4 py-4 text-sm leading-7 text-muted"
                  >
                    {item}
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-3">
                <Button href="/projects" size="lg">
                  进入项目总览
                </Button>
                <Button href="/about" size="lg" variant="secondary">
                  查看站点定位
                </Button>
              </div>
            </div>

            <Card>
              <CardHeader>
                <CardTitle>站点结构</CardTitle>
                <CardDescription>
                  第一轮先把内容骨架、页面语气和项目结构收稳，再继续补充截图、架构图和公开入口。
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-0 divide-y divide-line">
                {siteConfig.hero.structure.map((item) => (
                  <div key={item.label} className="py-4 first:pt-0 last:pb-0">
                    <p className="text-xs font-medium tracking-[0.12em] text-soft">
                      {item.label}
                    </p>
                    <p className="mt-2 text-sm leading-7 text-foreground">{item.value}</p>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="grid gap-px overflow-hidden rounded-[1.25rem] border border-line bg-line md:grid-cols-3">
            {homeMetrics.map((metric) => (
              <div key={metric.label} className="bg-background-elevated px-5 py-5">
                <p className="text-[1.05rem] font-semibold text-accent">
                  {metric.value}
                </p>
                <p className="mt-1 text-sm font-medium text-foreground">{metric.label}</p>
                <p className="mt-3 text-sm leading-7 text-muted">{metric.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <Section
        eyebrow="核心项目"
        title="项目是这个网站最重要的部分。"
        description="第一版优先把四个核心项目讲清楚。它们分别对应桌面系统、异步平台、工程基础设施和探索性建模，也构成了这个站点最主要的技术轮廓。"
        actions={
          <Button href="/projects" variant="secondary">
            查看全部项目
          </Button>
        }
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} compact />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="技术方向"
        title="当前网站主要沿着这四条技术方向展开。"
        description="它们不是互相割裂的栏目，而是会在项目、笔记和后续扩展内容里反复交叉出现。"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {technicalDirections.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="工程思考"
        title="项目之外，我更愿意持续沉淀这些问题。"
        description="它们决定了这个网站不会停留在项目列表层面，而会逐步长出更完整的工程叙述。"
        actions={
          <Button href="/notes" variant="secondary">
            查看 Notes
          </Button>
        }
      >
        <div className="grid gap-5 md:grid-cols-3">
          {thinkingThemes.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>

        <div className="mt-8 grid gap-5 lg:grid-cols-3">
          {featuredNotes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="继续阅读"
        title="这版已经具备长期维护的骨架。"
        description="下一步更适合继续往里补真实材料，而不是再去堆更多功能。关于页负责说明站点取向，Notes 负责承接方法和判断。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle>关于页</CardTitle>
              <CardDescription>
                说明这个站点为什么存在、关注什么，以及为什么它不按简历或求职页的方式来组织内容。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button href="/about" variant="secondary">
                查看 About
              </Button>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>笔记页</CardTitle>
              <CardDescription>
                承接跨项目的方法、部署治理、任务边界和探索性工作的表达方式，适合持续扩展。
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button href="/notes" variant="secondary">
                查看 Notes
              </Button>
            </CardContent>
          </Card>
        </div>
      </Section>
    </>
  );
}
