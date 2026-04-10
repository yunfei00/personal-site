import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { BulletList } from "@/components/ui/bullet-list";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { focusAreas, siteConfig, workingPrinciples } from "@/content/site";

export const metadata: Metadata = {
  title: "关于",
  description: "关于这个个人技术展示网站的定位、内容方向和工程取向。",
};

const positioningCards = [
  {
    title: "它不打算做什么",
    description:
      "不把整站写成求职页，不用模板式自我包装，也不把所有内容都压成一份技术简历。",
  },
  {
    title: "它真正关注什么",
    description:
      "用项目、工程基础设施和系统判断来说明长期积累，而不是靠口号或泛化表达来制造成熟感。",
  },
];

const evolutionDirections = [
  {
    title: "继续补项目材料",
    description:
      "项目详情页已经为截图、架构图和流程图留出结构，后续补内容时不需要重做页面骨架。",
  },
  {
    title: "把 Notes 扩展为文章",
    description:
      "笔记目前以主题卡片承接方向，后续可以自然扩展为文章详情，而不需要改动信息架构。",
  },
  {
    title: "按需补充公开入口",
    description:
      "正式对外时只需补充真实邮箱、仓库或其他异步入口，不必重新设计联系页结构。",
  },
];

export default function AboutPage() {
  return (
    <>
      <PageIntro
        eyebrow="站点定位"
        title="这里更像一份长期维护的技术档案，而不是简历式自我介绍。"
        description="这个网站希望呈现的是长期积累下来的判断方式：如何理解系统边界、如何组织复杂项目，以及如何把探索性工作放回它应有的位置。"
        aside={
          <Card>
            <CardHeader>
              <CardTitle>你会在这里看到什么</CardTitle>
            </CardHeader>
            <CardContent className="pt-0">
              <BulletList
                items={[
                  "真实项目，而不是泛化案例",
                  "工程实践，而不是技术词汇堆叠",
                  "系统思考，而不是求职式包装",
                ]}
              />
            </CardContent>
          </Card>
        }
      />

      <Section
        eyebrow="表达方式"
        title="这个网站会刻意避开简历页的叙述习惯。"
        description="相比把经历浓缩成关键词，我更希望把项目边界、流程组织和工程判断保留下来。"
      >
        <div className="grid gap-5 lg:grid-cols-2">
          {positioningCards.map((item) => (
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
        eyebrow="内容范围"
        title="站点主要围绕这几类内容展开。"
        description="它们不是彼此割裂的栏目，而是会在项目页、笔记页和后续更新中相互印证。"
      >
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {focusAreas.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
          <Card>
            <CardHeader>
              <CardTitle>长期技术积累</CardTitle>
              <CardDescription>
                {siteConfig.name}
                不只记录“做过什么”，也会记录如何形成判断、如何组织方法，以及哪些问题值得长期追踪。
              </CardDescription>
            </CardHeader>
          </Card>
        </div>
      </Section>

      <Section
        eyebrow="组织原则"
        title="我希望它在结构上也体现工程思维。"
        description="页面内容如何被组织，往往和代码结构一样重要。写清楚边界、层次和语气，本身就是网站质量的一部分。"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {workingPrinciples.map((principle) => (
            <Card key={principle.title}>
              <CardHeader>
                <CardTitle>{principle.title}</CardTitle>
                <CardDescription>{principle.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="后续扩展"
        title="第一版的目标，是先把长期可维护的骨架起好。"
        description="页面结构已经按后续持续补充的方式设计好，未来继续填内容时，不需要重做信息架构。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {evolutionDirections.map((item) => (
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
