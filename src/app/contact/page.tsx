import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { communicationModes, contactTopics } from "@/content/site";

export const metadata: Metadata = {
  title: "联系",
  description: "联系页与交流说明，介绍适合讨论的话题和沟通方式偏好。",
};

export default function ContactPage() {
  return (
    <>
      <PageIntro
        eyebrow="联系说明"
        title="联系页更像沟通说明，而不是营销式转化页。"
        description="如果交流围绕具体项目、系统问题或工程方法，我更偏好异步、带上下文的沟通方式。当前版本不接入表单和后端，正式公开时只需补充真实联络入口。"
        aside={
          <Card>
            <CardHeader>
              <CardTitle>当前版本说明</CardTitle>
              <CardDescription>
                V1 保持纯前端静态结构，不引入在线表单、数据库或 CMS。
              </CardDescription>
            </CardHeader>
          </Card>
        }
      />

      <Section
        eyebrow="适合讨论的话题"
        title="这些方向最适合在这个站点的语境里继续交流。"
        description="如果问题带着明确目标、约束和背景，通常更容易形成高质量讨论。"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {contactTopics.map((topic) => (
            <Card key={topic.title}>
              <CardHeader>
                <CardTitle>{topic.title}</CardTitle>
                <CardDescription>{topic.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section
        eyebrow="沟通偏好"
        title="我更偏好的交流方式"
        description="页面先把沟通方式和信息期望说清楚，后续补充真实入口时也更容易保持一致。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {communicationModes.map((mode) => (
            <Card key={mode.title}>
              <CardHeader>
                <CardTitle>{mode.title}</CardTitle>
                <CardDescription>{mode.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section size="compact">
        <Card>
          <CardHeader>
            <CardTitle>后续扩展方式</CardTitle>
            <CardDescription>
              当前结构已经预留好了公开联络入口的位置。等站点正式发布时，可以补充邮箱、GitHub、Issue
              模板或其他对外渠道，而不用改动页面布局。
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3 pt-0 text-sm leading-7 text-muted">
            <p>建议继续保持异步、可追溯的方式，例如邮件、仓库链接或结构化表单。</p>
            <p>如果后续需要表单提交，再增加轻量后端或第三方表单服务即可，不会影响当前前端架构。</p>
          </CardContent>
        </Card>
      </Section>
    </>
  );
}
