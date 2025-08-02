# XY - 前端技术导航

这是一个基于 React + TypeScript + Tailwind CSS 重构的个人技术导航网站。

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── ProfileCard.tsx      # 个人介绍卡片
│   ├── Card.tsx            # 通用卡片组件
│   ├── CardHeader.tsx      # 卡片头部组件
│   ├── ContactCard.tsx     # 联系方式卡片
│   ├── TechStack.tsx       # 技术栈组件
│   ├── LearningRecord.tsx  # 学习记录组件
│   ├── ProjectCard.tsx     # 项目卡片组件
│   ├── ProjectShowcase.tsx # 项目展示组件
│   └── InfoCard.tsx        # 信息卡片组件
├── data/               # 数据配置
│   └── profileData.ts      # 个人资料数据
├── App.tsx            # 主应用组件
└── main.tsx           # 应用入口
```

## 组件说明

### 核心组件
- **ProfileCard**: 个人介绍卡片，包含头像、姓名、职位和描述
- **Card**: 通用卡片组件，提供统一的样式和悬停效果
- **CardHeader**: 卡片头部组件，包含图标和标题
- **InfoCard**: 信息卡片组件，用于显示网站介绍和未来展望

### 功能组件
- **ContactCard**: 联系方式卡片，支持多种联系方式
- **TechStack**: 技术栈展示，包含技术图标和核心技能
- **LearningRecord**: 学习记录展示，包含学习链接
- **ProjectCard**: 项目卡片，详细展示项目信息
- **ProjectShowcase**: 项目展示容器

## 技术栈

- **React 19**: 现代化的 React 框架
- **TypeScript**: 类型安全的 JavaScript
- **Tailwind CSS**: 实用优先的 CSS 框架
- **Font Awesome**: 图标库
- **Google Fonts**: 字体库

## 特性

- ✅ 响应式设计，支持移动端和桌面端
- ✅ 组件化架构，易于维护和扩展
- ✅ TypeScript 类型安全
- ✅ 现代化的 UI 设计
- ✅ 平滑的动画效果
- ✅ 可复用的组件设计

## 开发

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 构建生产版本
pnpm build

# 预览生产版本
pnpm preview
```

## 自定义

所有数据都在 `src/data/profileData.ts` 文件中配置，包括：

- 个人资料信息
- 联系方式
- 技术栈
- 学习记录
- 项目展示
- 网站介绍和未来展望

修改这些数据即可快速更新网站内容。

## 部署

项目使用 Vite 构建，可以部署到任何静态网站托管服务：

- Vercel
- Netlify
- GitHub Pages
- 等等

构建后的文件在 `dist` 目录中。
