# AI多模态项目 (ai_multimodal_web)

## 项目介绍

AI多模态项目是一个基于Vue 3.5 + Vite + Element Plus构建的现代化前端应用，旨在提供多模态AI服务的用户界面，支持文本、图像、语音等多种数据类型的交互与处理。

## 技术栈

- **前端框架**: Vue 3.5 (Composition API 优先)
- **构建工具**: Vite 7
- **路由管理**: Vue Router 4
- **状态管理**: Pinia
- **UI框架**: Element Plus 2.7
- **图标库**: @element-plus/icons-vue
- **HTTP客户端**: 预留Axios接口
- **开发语言**: JavaScript

## 项目结构

```
├── .env.development          # 开发环境配置文件
├── .env.production           # 生产环境配置文件
├── .gitignore                # Git忽略文件配置
├── README.md                 # 项目说明文档
├── index.html                # HTML入口文件
├── package.json              # 项目依赖配置
├── vite.config.js            # Vite构建配置
├── public/                   # 静态资源目录
└── src/                      # 源代码目录
    ├── App.vue               # 应用根组件
    ├── main.js               # 应用入口文件
    ├── style.css             # 全局样式文件
    ├── api/                  # API请求模块（待实现）
    ├── assets/               # 静态资源（图片、字体等）
    ├── components/           # 通用组件目录
    ├── layouts/              # 布局组件目录（待实现）
    ├── router/               # 路由配置
    │   └── index.js          # 路由配置文件
    ├── store/                # Pinia状态管理
    │   └── index.js          # store配置文件
    ├── utils/                # 工具函数目录（待实现）
    └── views/                # 页面组件目录
        └── TestView.vue      # 测试页面组件
```

## 环境配置

项目使用环境变量管理不同环境的配置：

### 开发环境 (.env.development)
```
# API基础URL
VITE_API_BASE_URL=http://localhost:8080
# 应用标题
VITE_APP_TITLE=AI多模态项目开发环境
```

### 生产环境 (.env.production)
```
# API基础URL
VITE_API_BASE_URL=https://api.ai-multimodal.com
# 应用标题
VITE_APP_TITLE=AI多模态项目
```

## 开发与构建

### 安装依赖

```bash
npm install
```

### 启动开发服务器

开发服务器默认运行在 http://localhost:3000

```bash
npm run dev
```

### 构建生产版本

```bash
npm run build
```

构建后的文件将输出到 `dist/` 目录，并按照 js、css、images 分文件夹组织资源。

### 预览生产版本

```bash
npm run preview
```

## 核心功能

### 测试页面 (TestView)

项目包含一个测试页面，演示了Element Plus组件的基本使用：
- 点击按钮弹出对话框
- 在对话框中输入内容并点击确认后，在控制台打印输入内容

### 路由配置

目前配置了根路径（/）指向TestView组件，可根据需求扩展更多路由。

### 状态管理

使用Pinia进行状态管理，已配置基础的app store，包含应用标题、加载状态和用户信息等示例状态。

## API交互

项目已在vite.config.js中配置了API代理，开发环境下通过 `/api` 路径代理请求到环境变量指定的API地址。

## Vite配置特性

- **路径别名**: 配置了 `@` 别名指向 `src` 目录，方便模块导入
- **开发服务器**: 端口设置为3000，支持API代理
- **构建优化**: 资源按js、css、images分文件夹输出，便于CDN部署

## 开发规范

项目遵循TRAE-VUE-NODE全栈开发规范：
- 使用Vue 3 Composition API优先
- 组件化开发，提高代码复用性
- 模块化设计，降低代码耦合度
- 统一的命名约定和代码风格

## 许可证

MIT License

## 注意事项

- 项目目前处于初始化阶段，核心业务功能需要进一步开发
- 生产环境部署前请确保配置正确的API地址和其他环境变量
- 开发过程中请遵循代码规范，保持代码整洁和可维护性
