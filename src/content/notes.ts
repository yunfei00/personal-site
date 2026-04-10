export type Note = {
  category: string;
  excerpt: string;
  points: string[];
  slug: string;
  status: string;
  title: string;
};

export const notes: Note[] = [
  {
    slug: "system-not-script",
    title: "把桌面工具做成系统，而不是堆功能",
    category: "工程实践",
    status: "持续整理",
    excerpt:
      "当一个工具同时承担设备控制、数据采集和分析展示时，真正的难点通常不是界面，而是流程边界、异常恢复和结果可追溯性。",
    points: [
      "界面只是入口，真正决定可用性的往往是扫描流程与数据模型。",
      "设备接入和可视化必须被组织进同一条工作流，否则效率只会局部提升。",
      "桌面系统一旦进入现场使用，稳定性和可复现性往往比炫技更重要。",
    ],
  },
  {
    slug: "async-inference-boundaries",
    title: "异步推理平台里的任务边界与失败恢复",
    category: "平台结构",
    status: "公开草稿",
    excerpt:
      "推理平台的复杂度往往不来自模型本身，而来自上传、排队、调度、执行、回传和失败重试这一整条链路。",
    points: [
      "任务状态定义越清晰，前后端协同和故障定位成本越低。",
      "GPU / CPU 混合执行场景下，资源调度策略会直接影响体验和吞吐。",
      "异步系统需要把“失败以后会怎样”设计进正常流程，而不是事后补救。",
    ],
  },
  {
    slug: "image-release-governance",
    title: "镜像版本治理不是发布细节，而是基础设施问题",
    category: "工程基础设施",
    status: "持续整理",
    excerpt:
      "当 CPU / GPU、多环境和多版本同时存在时，镜像命名、版本策略和发布流程不再是附属问题，而是交付基础设施的一部分。",
    points: [
      "没有统一版本策略时，部署链路很快会失去可追溯性。",
      "基础设施的价值，在于把团队经验沉淀成可重复执行的约束。",
      "规范不是让流程变重，而是让发布不再依赖个人记忆。",
    ],
  },
  {
    slug: "exploratory-project-framing",
    title: "探索性项目应该如何被写进技术网站",
    category: "系统思考",
    status: "方向确定",
    excerpt:
      "并非所有项目都应该被包装成成熟交付物。探索性工作更需要说明假设、边界、验证路径和阶段性认知。",
    points: [
      "把探索性项目写成成功案例，反而会削弱内容的可信度。",
      "清楚说明尚未收敛的部分，是一种成熟的技术表达方式。",
      "在个人技术站里，探索项目更适合呈现思考过程，而不是夸大结果。",
    ],
  },
];

export const featuredNotes = notes.slice(0, 3);
