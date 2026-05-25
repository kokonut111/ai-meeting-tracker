AI Meeting Action Tracker

从会议纪要到任务闭环，用 AI 让每一个 action item 都不落地。

产品定位
专做「会议纪要 → 任务执行」的闭环追踪工具。不做转写，聚焦会后执行力。
核心功能

AI 智能提取：粘贴/上传会议纪要 → Claude AI 自动提取任务、负责人、截止日期、优先级
Kanban 看板：拖拽式任务管理，支持 待办 / 进行中 / 已完成 / 已逾期 四列
自动逾期检测：超过截止日期的任务自动标红
数据统计：按负责人完成率、按优先级分布的可视化看板
Dashboard：一目了然的团队任务总览

技术栈

前端：Next.js 16 + TypeScript + Tailwind CSS + shadcn/ui
AI：Anthropic Claude API (Sonnet 4.6)
数据库：Prisma + SQLite
拖拽：@dnd-kit/core
状态管理：Zustand

本地运行
bashgit clone https://github.com/kokonut111/ai-meeting-tracker.git
cd ai-meeting-tracker
npm install
配置环境变量，在根目录创建 .env：
DATABASE_URL="file:./dev.db"
ANTHROPIC_API_KEY="你的Anthropic API Key"
初始化数据库并启动：
bashnpx prisma db push
npm run dev
打开 http://localhost:3000 即可使用。
使用流程

点击「新建会议」，粘贴会议纪要文本
点击「提取 Action Items」，AI 自动识别任务
进入「任务看板」，拖拽管理任务状态
在「Dashboard」和「数据统计」查看完成情况

项目结构
src/
├── app/                  # Next.js 页面路由
│   ├── page.tsx          # Dashboard 首页
│   ├── board/            # Kanban 看板
│   ├── meetings/new/     # 新建会议
│   ├── analytics/        # 数据统计
│   └── api/              # API 路由
├── components/           # React 组件
│   ├── board/            # 看板相关组件
│   ├── meeting/          # 会议输入组件
│   └── layout/           # 布局组件
├── lib/                  # 工具函数
│   ├── ai.ts             # Claude API 封装
│   └── prisma.ts         # 数据库客户端
├── store/                # Zustand 状态管理
└── types/                # TypeScript 类型定义