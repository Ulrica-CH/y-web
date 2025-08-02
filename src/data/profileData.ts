import avatar from "../assets/avatar.jpeg";
// 个人资料数据
export const profileData = {
  name: "XY",
  title: "前端开发工程师",
  description: "热爱前端技术，专注于JavaScript、Vue3、Vite、TypeScript等现代前端技术栈。",
  avatarUrl: avatar // 可选的头像URL，设为 undefined 时显示默认图标
};

// 联系方式数据
export const contactData = [
  {
    icon: "fab fa-qq",
    text: "QQ：210871791",
    color: "text-blue-500"
  },
  {
    icon: "fab fa-weixin",
    text: "微信：MichstaBe_XY_",
    color: "text-green-500"
  },
  {
    icon: "fab fa-github",
    text: "GitHub：Ulrica-CH",
    link: "https://github.com/Ulrica-CH",
    color: "text-gray-800"
  }
];

// 技术栈数据
export const techStackData = {
  techs: [
    { icon: "fab fa-html5", name: "HTML5", color: "text-orange-500" },
    { icon: "fab fa-css3-alt", name: "CSS3", color: "text-blue-600" },
    { icon: "fab fa-js-square", name: "JavaScript", color: "text-yellow-400" },
    { icon: "fab fa-js", name: "TypeScript", color: "text-blue-600" },
    { icon: "fab fa-vuejs", name: "Vue.js", color: "text-green-500" },
    { icon: "fab fa-node-js", name: "Node.js", color: "text-green-600" },
    { icon: "fas fa-cogs", name: "Webpack", color: "text-gray-600" },
    { icon: "fas fa-bolt", name: "Vite", color: "text-purple-500" },
    { icon: "fab fa-git-alt", name: "Git", color: "text-orange-600" },
    { icon: "fab fa-docker", name: "Docker", color: "text-blue-500" }
  ],
  coreSkills: [
    "JavaScript原理：熟悉Event Loop、浏览器渲染、垃圾回收、异步编程、Babel编译等",
    "Vue生态：了解响应式原理、diff算法、模板编译，可结合TypeScript开发迭代项目",
    "工程化：熟悉模块化、构建工具Webpack/Vite/tsup/turbo、性能优化等",
    "项目搭建：掌握从0到1搭建，monorepo模式、规范化、组件库集成、版本控制、构建发布",
    "Node.js：对Stream流、Http服务、进程模块等有一定了解，可自定义封装脚手架",
    "AI技术：关注AI辅助编程Cursor、AI提示词及流程、调用AI接口快速创建组件代码"
  ]
};

// 学习记录数据
export const learningData = [
  {
    icon: "fas fa-book",
    title: "前端技术学习笔记",
    description: "VitePress文档网站",
    url: "http://localhost:5173/"
  },
  {
    icon: "fab fa-github",
    title: "GitHub仓库",
    description: "学习项目源码",
    url: "https://github.com/your-username/Study_Node"
  }
];

// 项目展示数据
export const projectsData = [
  {
    icon: "fas fa-chart-line",
    title: "一体化监控埋点可视化平台",
    techStack: ["Vue3", "TypeScript", "Vite", "NestJS", "ClickHouse", "ECharts", "Docker"],
    features: ["性能指标采集与监控 | 异常错误捕获与分析 | 页面行为埋点统计 | 数据可视化展示 | 跨平台跨设备监控 | Monorepo架构设计"],
    responsibilities: ["前端架构设计与技术选型 | 埋点SDK开发与性能优化 | 数据可视化组件开发 | Monorepo工程化配置 | Docker容器化部署"],
    description: "基于PerformanceObserver、NestJs、ClickHouse、Vue3、Vite、TypeScript、Echarts开发的埋点可视化平台，采用monorepo模式，包含埋点SDK、可视化平台、数据分析服务等多个子项目。通过云服务器结合docker-compose部署，可实现跨平台、跨设备、跨浏览器、跨网络的性能监控和数据分析。",
    demoUrl: "#"
  },
  {
    icon: "fas fa-tools",
    title: "快速搭建项目封装脚手架",
    techStack: ["Commander.js", "Vue3", "Vite", "TypeScript", "ECharts"],
    features: ["项目初始化模板 | 自动化构建流程 | 一键部署功能 | 代码质量检测 | 测试框架集成 | 开发环境配置"],
    responsibilities: ["脚手架核心功能开发 | 项目模板设计与实现 | 构建流程自动化 | CLI交互界面开发 | 文档编写与维护"],
    description: "基于Commander.js开发的现代化项目脚手架工具，支持Vue3、Vite、TypeScript等技术栈的快速项目搭建。提供完整的项目初始化、构建、部署、测试等功能，大幅提升开发效率。",
    demoUrl: "#"
  },
  {
    icon: "fas fa-cubes",
    title: "基于Vue3的组件库",
    techStack: ["Vue3", "TypeScript", "Vite", "Vitest", "Storybook"],
    features: ["现代化组件设计 | TypeScript类型支持 | 完整的单元测试 | 详细的文档说明 | 主题定制能力 | 按需加载支持"],
    responsibilities: ["组件库架构设计 | 核心组件开发 | TypeScript类型定义 | 单元测试编写 | 文档系统搭建"],
    description: "基于Vue3和TypeScript开发的现代化组件库，提供丰富的UI组件和完善的开发工具链。支持主题定制、按需加载，配备完整的测试覆盖率和详细的文档说明。",
    demoUrl: "#"
  }
];

// 网站介绍内容
export const websiteInfoContent = "这是一个个人技术导航网站，整合了技术栈信息、学习笔记记录、项目展示和未来展望，方便快速访问和管理。";

// 未来展望内容
export const futureVisionContent = {
  description: "致力于全栈开发工程师，在以下领域持续深耕：",
  items: [
    "前端工程化及性能优化",
    "微前端架构设计与实践", 
    "可视化领域深入与研究",
    "AI在前端的应用与发展"
  ]
}; 