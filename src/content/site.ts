export const navigation = [
  { href: "/", label: "首页" },
  { href: "/about", label: "关于" },
  { href: "/projects", label: "项目" },
  { href: "/notes", label: "笔记" },
  { href: "/contact", label: "联系" },
];

export const siteConfig = {
  name: "工程实践档案",
  description:
    "一个用于展示真实项目、工程实践与系统思考的个人技术网站，强调长期积累、工程基础设施与问题边界。",
  hero: {
    eyebrow: "个人技术展示网站",
    title: "把真实系统、工程基础设施与技术判断，整理成一个长期更新的技术档案。",
    description:
      "这个网站不试图把自己包装成模板化 landing page。它更像一份持续维护的技术档案：项目是主体，工程方法是骨架，系统思考与探索记录是向外延伸的部分。",
    highlights: [
      "围绕真实项目组织内容，而不是罗列技能关键词。",
      "强调边界、流程和交付约束，而不只展示结果页面。",
      "允许探索性项目保留未收敛状态，按真实阶段来呈现。",
    ],
    structure: [
      {
        label: "内容重心",
        value: "项目展示、工程基础设施、系统思考",
      },
      {
        label: "表达方式",
        value: "中文为主，偏工程叙述，不走简历式话术",
      },
      {
        label: "当前阶段",
        value: "V1 先把结构、语气与页面系统收稳，再逐步补充细节",
      },
    ],
  },
};

export const homeMetrics = [
  {
    label: "核心项目",
    value: "4",
    description: "覆盖桌面系统、异步推理平台、工程基础设施与探索性建模。",
  },
  {
    label: "技术主线",
    value: "4",
    description: "系统控制、任务平台、交付治理和探索验证会构成站点的长期内容结构。",
  },
  {
    label: "更新方式",
    value: "持续维护",
    description: "页面骨架已经稳定，后续可以按模块补充截图、架构图、文章和公开入口。",
  },
];

export const focusAreas = [
  {
    title: "系统型项目",
    description:
      "优先呈现那些有明确边界、模块关系和流程闭环的项目，而不是孤立功能演示。",
  },
  {
    title: "工程基础设施",
    description:
      "把发布链路、版本治理、部署规范和交付约束视为项目主体的一部分。",
  },
  {
    title: "探索与验证",
    description:
      "对尚未收敛的问题保持诚实表达，清楚说明假设、实验路径和阶段性结论。",
  },
];

export const technicalDirections = [
  {
    title: "系统控制与数据采集",
    description:
      "关注设备接入、扫描流程、采集链路与结果可视化如何被组织成一套完整工作流。",
  },
  {
    title: "异步任务与平台结构",
    description:
      "关注任务生命周期、调度边界、混合资源利用，以及平台如何从功能走向可交付。",
  },
  {
    title: "工程基础设施与交付治理",
    description:
      "关注镜像治理、发布流程、环境适配和版本表达，让交付链路从经验驱动走向规则驱动。",
  },
  {
    title: "探索性建模与验证",
    description:
      "关注问题建模、实验组织和阶段性验证，而不是把探索工作包装成已经完成的交付。",
  },
];

export const thinkingThemes = [
  {
    title: "边界如何定义",
    description:
      "比起一开始就选技术，我更在意系统要解决什么问题、有哪些输入输出，以及哪些部分应该被隔离。",
  },
  {
    title: "流程如何收束",
    description:
      "工程感通常来自流程是否稳定、发布是否可追溯、异常是否能回到结构里，而不是来自界面有多复杂。",
  },
  {
    title: "探索如何描述",
    description:
      "不是所有工作都应该被写成成功案例。把探索状态、实验路径和当前结论讲清楚，本身就是成熟表达。",
  },
];

export const workingPrinciples = [
  {
    title: "先定义边界，再进入实现",
    description:
      "先把系统要解决的问题、输入输出和协作关系讲清楚，再决定代码应该如何组织。",
  },
  {
    title: "优先搭可复用骨架",
    description:
      "如果一个方向值得长期维护，它就不应该从零散页面和一次性代码开始，而应先有稳定结构。",
  },
  {
    title: "把探索和交付区分开来",
    description:
      "成熟交付与探索性工作需要不同叙述方式。把它们区分清楚，本身就是一种工程判断。",
  },
];

export const notesDirections = [
  {
    title: "系统拆解与问题建模",
    description:
      "记录如何界定问题、拆分模块和梳理工作流，让复杂系统的结构更容易被看见。",
  },
  {
    title: "部署、版本与发布治理",
    description:
      "记录那些经常被低估但决定交付质量的问题，例如版本表达、环境差异和发布规范。",
  },
  {
    title: "探索性工作的表达方式",
    description:
      "记录如何组织实验、保留边界，以及如何让探索性项目在叙述上保持诚实而不失结构。",
  },
];

export const contactTopics = [
  {
    title: "系统型项目的结构设计",
    description:
      "适合讨论需求边界、模块划分、流程闭环，以及如何把复杂问题收束成可交付系统。",
  },
  {
    title: "工程基础设施与发布流程",
    description:
      "适合围绕镜像治理、版本策略、部署规范和交付链路中的约束设计继续交流。",
  },
  {
    title: "探索性问题与验证路径",
    description:
      "适合讨论如何组织实验、界定阶段目标，以及如何诚实呈现尚未收敛的技术工作。",
  },
];

export const communicationModes = [
  {
    title: "异步沟通优先",
    description:
      "如果问题包含背景、目标、约束和当前状态，异步沟通通常更高效，也更容易沉淀结论。",
  },
  {
    title: "围绕具体上下文交流",
    description:
      "相比泛泛交流，我更偏好围绕项目页面、结构图、日志、任务链路或文档来讨论实际问题。",
  },
  {
    title: "保留可追溯信息",
    description:
      "邮件、仓库链接、Issue 或结构化表单更适合这类站点的长期维护方式，后续扩展也更轻量。",
  },
];
