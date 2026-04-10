import type { Metadata } from "next";
import { PageIntro } from "@/components/shared/page-intro";
import { NoteCard } from "@/components/shared/note-card";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Section } from "@/components/ui/section";
import { notes } from "@/content/notes";
import { notesDirections } from "@/content/site";

export const metadata: Metadata = {
  title: "笔记",
  description: "围绕系统设计、工程实践和探索性工作的笔记主题页。",
};

const noteScopes = [
  {
    title: "项目之外的方法沉淀",
    description:
      "项目页负责展开事实，Notes 更适合整理那些跨项目复用的方法、判断标准和工程经验。",
  },
  {
    title: "先把主题长出来",
    description:
      "第一版先沉淀主题卡片，不强行凑成长文；等内容成熟后，再扩展成更完整的文章结构。",
  },
  {
    title: "保持工程化语气",
    description:
      "这里优先解释边界、流程和权衡，而不是把内容写成空泛心得或泛化方法论。",
  },
];

export default function NotesPage() {
  return (
    <>
      <PageIntro
        eyebrow="笔记与思考"
        title="Notes 用来承接项目之外的工程判断。"
        description="这里会逐步整理那些不适合直接塞进项目介绍、但又能持续体现技术判断的内容，例如任务边界、部署治理、系统拆解，以及探索性工作的表达方式。"
        aside={
          <Card>
            <CardHeader>
              <CardTitle>当前形态</CardTitle>
              <CardDescription>
                先以主题卡片沉淀方向，后续再扩展为独立文章页，保持结构稳定。
              </CardDescription>
            </CardHeader>
          </Card>
        }
      />

      <Section
        eyebrow="主要方向"
        title="这部分内容目前沿着三条线继续展开。"
        description="它们和项目页互相补充：项目页展开事实，Notes 负责沉淀跨项目的方法和判断。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {notesDirections.map((item) => (
            <Card key={item.title}>
              <CardHeader>
                <CardTitle>{item.title}</CardTitle>
                <CardDescription>{item.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </Section>

      <Section size="compact">
        <div className="grid gap-5 lg:grid-cols-2">
          {notes.map((note) => (
            <NoteCard key={note.slug} note={note} />
          ))}
        </div>
      </Section>

      <Section
        eyebrow="页面角色"
        title="为什么单独保留一个 Notes 区域"
        description="如果把这些内容全部塞进 About 或 Projects，反而会削弱它们作为长期方法沉淀的价值。"
        size="compact"
      >
        <div className="grid gap-5 md:grid-cols-3">
          {noteScopes.map((item) => (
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
