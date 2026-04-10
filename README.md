# Personal Site

一个以中文为主的个人技术展示网站，聚焦真实项目、工程实践与系统思考。

这不是求职落地页，而是一个适合长期维护和持续补充内容的个人技术品牌站点。第一版采用纯前端静态内容，不接入后端、数据库或 CMS，先把结构、风格和可扩展性搭稳。

## 技术栈

- Next.js 16
- TypeScript
- Tailwind CSS 4
- App Router

## 当前页面

- `/`
- `/about`
- `/projects`
- `/projects/[slug]`
- `/notes`
- `/contact`

## 内容方向

- 项目展示
- 工程实践
- 系统思考
- 长期技术积累

## 核心项目

- 近场扫描系统
- Django 推理平台
- 镜像管理与部署平台
- 电磁场建模（探索性项目）

## 本地运行

已在以下环境完成安装与构建验证：

- Node.js `v24.14.0`
- npm `11.9.0`

启动步骤：

```bash
npm install
npm run dev
```

默认访问地址：

```text
http://localhost:3000
```

常用命令：

```bash
npm run lint
npm run build
npm run start
```

## 项目结构

```text
src/
  app/           路由与页面
  components/    布局与可复用 UI 组件
  content/       站点内容数据
  lib/           通用工具
```

## 设计与实现原则

- 浅色主题，专业、克制、安静、工程感
- 以可维护和可扩展为优先，不追求花哨视觉
- 通过内容数据与组件复用，避免页面之间重复堆砌
- 项目型内容优先，不使用“简历 / 求职 / hire me”式叙事
