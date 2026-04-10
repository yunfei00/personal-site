import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { ProjectCard } from "@/components/shared/project-card";
import { BulletList } from "@/components/ui/bullet-list";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { projects } from "@/content/projects";

export const metadata: Metadata = {
  title: "项目",
  description: "围绕真实系统项目、平台建设、工程基础设施与探索性工作的项目展示页。",
};

const readingAngles = [
  {
    title: "先看问题边界",
    description:
      "每个项目都会先说明它试图解决什么问题，以及为什么这不是单点功能就能处理的任务。",
  },
  {
    title: "再看结构与流程",
    description:
      "重点不在于技术名词，而在于模块、链路、状态和交付约束如何被组织起来。",
  },
  {
    title: "最后看项目属性",
    description:
      "交付型系统、工程基础设施和探索性项目应被用不同方式描述，而不是套同一种模板。",
  },
];

export default function ProjectsPage() {
  return (
    <>
      <PageIntro
        eyebrow="项目总览"
        title="项目页是这个网站的核心主体。"
        description="这里展示的不是抽象案例，而是围绕真实工程问题组织起来的项目集合。当前收录的四个项目覆盖系统控制、异步平台、工程基础设施和探索性建模，也基本构成了这个站点的主轴。"
        aside={
          <Card>
            <CardHeader>
              <CardTitle>当前收录</CardTitle>
              <CardDescription>
                项目已经按不同属性区分开来，避免把所有内容都写成同一种“成功案例”。
              </CardDescription>
            </CardHeader>
            <div className="px-6 pb-6">
              <BulletList
                items={[
                  "桌面系统：近场扫描系统",
                  "Web 平台：Django 推理平台",
                  "工程基础设施：镜像管理与部署平台",
                  "探索性项目：电磁场建模",
                ]}
              />
            </div>
          </Card>
        }
      />

      <Section size="compact">
        <div className="grid gap-5 lg:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="阅读方式"
        title="项目页更适合按这三条线来阅读。"
        description="这样读会更容易看出网站想强调的工程判断，而不是把内容理解成技术堆叠。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {readingAngles.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>
    </>
  );
}
