---
alwaysApply: true
---

# AI 多模态项目前端开发规则文档

> **技术栈**: Vue 3.5 + Element Plus + Pinia + Vite + Sass
> **目标**: 构建高质量、可维护、可扩展的 AI 多模态应用前端系统

## 📋 核心架构原则

### 🏗️ 前端架构设计

**架构流程**: 用户交互 → 组件 → 状态管理 → API 调用 → 数据处理 → 视图更新

**层级职责**:

- **视图层(View)**: Vue 组件，负责 UI 展示和用户交互
- **状态管理层(Store)**: Pinia 状态管理，全局状态和业务逻辑
- **服务层(Service)**: API 调用封装，数据处理和转换
- **工具层(Utils)**: 公共工具函数，辅助方法
- **路由层(Router)**: 页面路由管理，权限控制
- **配置层(Config)**: 环境配置，常量定义

**设计原则**:

- 组件化：UI 拆分为可复用的独立组件
- 状态集中：复杂状态统一在 Pinia 中管理
- 响应式设计：适配不同屏幕尺寸
- 性能优化：懒加载、代码分割、缓存策略

### 📝 文件命名规范

| 类型           | 规范             | 示例              | 说明               |
| -------------- | ---------------- | ----------------- | ------------------ |
| **组件文件**   | PascalCase       | `UserProfile.vue` | 组件用大驼峰       |
| **页面文件**   | PascalCase       | `HomePage.vue`    | 页面组件大驼峰     |
| **工具文件**   | camelCase        | `apiClient.js`    | 工具文件小驼峰     |
| **Store 文件** | camelCase        | `userStore.js`    | Store 文件小驼峰   |
| **函数/变量**  | camelCase        | `getUserInfo`     | 函数变量小驼峰     |
| **CSS 类名**   | kebab-case       | `user-profile`    | CSS 类名使用连字符 |
| **常量**       | UPPER_SNAKE_CASE | `API_BASE_URL`    | 常量全大写加下划线 |

### 🎨 样式开发规范

**Sass 使用规范**:

- 使用 `<style lang="scss" scoped>` 语法
- 采用嵌套样式结构，保持层级清晰
- 使用变量管理颜色、字体、间距等设计令牌
- 遵循 BEM 命名规范：`.block__element--modifier`

**样式组织**:

```scss
.component-name {
  // 布局相关
  display: flex;
  position: relative;

  // 尺寸相关
  width: 100%;
  height: auto;

  // 间距相关
  padding: $spacing-md;
  margin: $spacing-sm;

  // 颜色相关
  background-color: $primary-color;
  color: $text-color;

  // 状态相关
  &:hover {
    background-color: $primary-hover;
  }

  &.active {
    border-color: $accent-color;
  }

  // 子元素
  &__element {
    font-size: $font-size-md;
  }

  &--modifier {
    border-radius: $border-radius-lg;
  }
}
```

### 🔧 组件开发规范

**Vue 3 Composition API 规范**:

- 优先使用 Composition API 而非 Options API
- 使用 `<script setup>` 语法糖
- 响应式数据使用 `ref` 和 `reactive`
- 计算属性使用 `computed`
- 生命周期钩子使用 `onMounted`, `onUnmounted` 等

**组件结构模板**:

```vue
<template>
  <div class="component-name">
    <!-- 组件内容 -->
  </div>
</template>

<script setup>
import { ref, reactive, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '@/stores'

// Props 定义
const props = defineProps({
  title: {
    type: String,
    required: true,
  },
})

// Emits 定义
const emit = defineEmits(['update', 'delete'])

// 响应式数据
const isLoading = ref(false)
const formData = reactive({
  name: '',
  email: '',
})

// 计算属性
const isFormValid = computed(() => {
  return formData.name && formData.email
})

// 方法
const handleSubmit = () => {
  // 处理逻辑
}

// 生命周期
onMounted(() => {
  // 初始化逻辑
})
</script>

<style lang="scss" scoped>
.component-name {
  // 样式定义
}
</style>
```

### 📊 状态管理规范

**Pinia Store 规范**:

- Store 文件命名：`useFeatureStore.js`
- 使用 `defineStore` 定义 store
- 状态、计算属性、方法分离组织
- 异步操作使用 async/await

**Store 结构模板**:

```javascript
import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import api from '@/api'

export const useUserStore = defineStore('user', () => {
  // State
  const user = ref(null)
  const isLoading = ref(false)

  // Getters
  const isLoggedIn = computed(() => !!user.value)
  const userRole = computed(() => user.value?.role)

  // Actions
  const login = async (credentials) => {
    isLoading.value = true
    try {
      const response = await api.auth.login(credentials)
      user.value = response.data
    } catch (error) {
      throw error
    } finally {
      isLoading.value = false
    }
  }

  const logout = () => {
    user.value = null
  }

  return {
    // State
    user,
    isLoading,
    // Getters
    isLoggedIn,
    userRole,
    // Actions
    login,
    logout,
  }
})
```

### 🌐 API 调用规范

**请求封装规范**:

- 使用 axios 进行 HTTP 请求
- 统一请求/响应拦截器
- 错误处理统一管理
- 请求取消机制

**API 调用示例**:

```javascript
// api/user.js
import request from '@/utils/request'

export const userApi = {
  // 获取用户列表
  getUsers: (params) => request.get('/api/users', { params }),

  // 获取用户详情
  getUserById: (id) => request.get(`/api/users/${id}`),

  // 创建用户
  createUser: (data) => request.post('/api/users', data),

  // 更新用户
  updateUser: (id, data) => request.put(`/api/users/${id}`, data),

  // 删除用户
  deleteUser: (id) => request.delete(`/api/users/${id}`),
}
```

### 🛣️ 路由管理规范

**路由配置规范**:

- 路由文件使用 kebab-case 命名
- 路由路径使用 kebab-case
- 路由元信息包含权限、标题等
- 懒加载页面组件

**路由守卫**:

```javascript
// 全局前置守卫
router.beforeEach(async (to, from, next) => {
  const userStore = useUserStore()

  // 检查认证状态
  if (to.meta.requiresAuth && !userStore.isLoggedIn) {
    next('/login')
    return
  }

  // 检查权限
  if (to.meta.roles && !to.meta.roles.includes(userStore.userRole)) {
    next('/403')
    return
  }

  next()
})
```

### 📱 响应式设计规范

#### 4.1 设计原则

- **移动优先**：采用移动优先的设计策略，先为小屏幕设备设计，再逐步增强大屏幕体验
- **渐进增强**：确保基本功能在所有设备上可用，然后根据设备能力逐步增强体验
- **内容优先**：确保内容在任何设备上都能清晰呈现，布局应服务于内容而非相反
- **一致性**：保持不同设备间用户体验的一致性，包括交互方式、视觉风格和功能流程

#### 4.2 断点系统

**断点定义**:

```scss
// 断点变量
$breakpoints: (
  xs: 480px,   // 小屏幕手机
  sm: 768px,   // 大屏幕手机和小平板
  md: 1024px,  // 平板设备
  lg: 1200px,  // 小型桌面设备
  xl: 1440px,  // 大型桌面设备
  2xl: 1920px  // 超大屏幕设备
);

// 媒体查询混入
@mixin respond-to($breakpoint) {
  @media (min-width: map-get($breakpoints, $breakpoint)) {
    @content;
  }
}

// 方向媒体查询
@mixin landscape {
  @media (orientation: landscape) {
    @content;
  }
}

@mixin portrait {
  @media (orientation: portrait) {
    @content;
  }
}

// 高分辨率屏幕
@mixin retina {
  @media (-webkit-min-device-pixel-ratio: 2), (min-resolution: 192dpi) {
    @content;
  }
}
```

**断点使用**:

```scss
// 使用示例
.container {
  width: 100%;
  padding: 1rem;
  
  @include respond-to('sm') {
    padding: 1.5rem;
  }
  
  @include respond-to('md') {
    max-width: 1024px;
    margin: 0 auto;
  }
  
  @include respond-to('lg') {
    max-width: 1200px;
  }
}

// 组合使用媒体查询
.card {
  @include respond-to('md') {
    @include landscape {
      display: flex;
      flex-direction: row;
    }
  }
}
```

#### 4.3 布局响应式

**栅格系统**:

- 使用 Element Plus 的响应式栅格系统
- 结合自定义断点创建灵活布局
- 使用 CSS Grid 和 Flexbox 实现复杂布局

```scss
// 自定义栅格系统
.grid {
  display: grid;
  grid-template-columns: repeat(1, 1fr);
  gap: 1rem;
  
  @include respond-to('md') {
    grid-template-columns: repeat(2, 1fr);
  }
  
  @include respond-to('lg') {
    grid-template-columns: repeat(3, 1fr);
  }
  
  @include respond-to('xl') {
    grid-template-columns: repeat(4, 1fr);
  }
}
```

**容器响应式**:

```scss
// 响应式容器
.container {
  width: 100%;
  padding-right: 1rem;
  padding-left: 1rem;
  margin-right: auto;
  margin-left: auto;
  
  @include respond-to('sm') {
    max-width: 720px;
    padding-right: 1.5rem;
    padding-left: 1.5rem;
  }
  
  @include respond-to('md') {
    max-width: 960px;
  }
  
  @include respond-to('lg') {
    max-width: 1140px;
  }
  
  @include respond-to('xl') {
    max-width: 1320px;
  }
}
```

#### 4.4 浏览器兼容性

**CSS 兼容性处理**:

```scss
// 使用 Autoprefixer 处理浏览器前缀
// 在 vite.config.js 中配置

// 手动添加浏览器前缀示例
.flex-container {
  display: -webkit-box;
  display: -ms-flexbox;
  display: flex;
  -webkit-box-orient: horizontal;
  -webkit-box-direction: normal;
  -ms-flex-direction: row;
  flex-direction: row;
}

// 渐变背景兼容性
.gradient-bg {
  background: -webkit-linear-gradient(top, #ff9a9e, #fad0c4);
  background: -moz-linear-gradient(top, #ff9a9e, #fad0c4);
  background: -o-linear-gradient(top, #ff9a9e, #fad0c4);
  background: linear-gradient(to bottom, #ff9a9e, #fad0c4);
}
```

**JavaScript 兼容性处理**:

```javascript
// 使用 Babel 处理 JavaScript 兼容性
// 在 vite.config.js 中配置

// 特性检测示例
if ('IntersectionObserver' in window) {
  // 使用 Intersection Observer API
} else {
  // 提供回退方案或 polyfill
}

// CSS 特性检测
function supportsCSS(property, value) {
  return CSS.supports(property, value);
}

if (supportsCSS('display', 'grid')) {
  // 使用 CSS Grid 布局
} else {
  // 提供回退布局方案
}
```

#### 4.5 触摸和鼠标交互

**触摸友好设计**:

```scss
// 触摸目标最小尺寸
.touch-target {
  min-width: 44px;
  min-height: 44px;
  
  // 触摸反馈
  &:active {
    opacity: 0.7;
    transform: scale(0.98);
  }
}

// 悬停效果（仅在非触摸设备上）
@media (hover: hover) {
  .button {
    transition: all 0.3s ease;
    
    &:hover {
      background-color: darken($primary-color, 10%);
    }
  }
}
```

**响应式交互组件**:

```vue
<template>
  <!-- 响应式导航组件 -->
  <nav class="responsive-nav">
    <!-- 桌面端水平导航 -->
    <div class="nav-desktop hidden md:block">
      <ul class="flex space-x-6">
        <li v-for="item in menuItems" :key="item.id">
          <a :href="item.link" class="nav-link">{{ item.title }}</a>
        </li>
      </ul>
    </div>
    
    <!-- 移动端汉堡菜单 -->
    <div class="nav-mobile md:hidden">
      <button @click="toggleMobileMenu" class="menu-button">
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
        <span class="hamburger-line"></span>
      </button>
      
      <div v-if="isMobileMenuOpen" class="mobile-menu">
        <ul class="space-y-4">
          <li v-for="item in menuItems" :key="item.id">
            <a :href="item.link" class="nav-link">{{ item.title }}</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref, onMounted, onUnmounted } from 'vue'

const isMobileMenuOpen = ref(false)
const menuItems = ref([
  { id: 1, title: '首页', link: '/' },
  { id: 2, title: '产品', link: '/products' },
  { id: 3, title: '关于', link: '/about' },
  { id: 4, title: '联系', link: '/contact' }
])

const toggleMobileMenu = () => {
  isMobileMenuOpen.value = !isMobileMenuOpen.value
}

// 监听屏幕尺寸变化
const checkScreenSize = () => {
  if (window.innerWidth >= 768) {
    isMobileMenuOpen.value = false
  }
}

onMounted(() => {
  window.addEventListener('resize', checkScreenSize)
})

onUnmounted(() => {
  window.removeEventListener('resize', checkScreenSize)
})
</script>

<style lang="scss" scoped>
.responsive-nav {
  // 导航样式
}

.nav-link {
  // 导航链接样式
}

.menu-button {
  // 汉堡菜单按钮样式
}

.hamburger-line {
  // 汉堡线条样式
}

.mobile-menu {
  // 移动端菜单样式
}
</style>
```

#### 4.6 图片和媒体响应式

**响应式图片**:

```vue
<template>
  <!-- 响应式图片组件 -->
  <picture>
    <!-- 高分辨率屏幕 -->
    <source 
      media="(min-width: 1024px)" 
      srcset="/images/large@2x.jpg 2x, /images/large.jpg 1x"
    >
    <source 
      media="(min-width: 768px)" 
      srcset="/images/medium@2x.jpg 2x, /images/medium.jpg 1x"
    >
    <!-- 默认图片 -->
    <img 
      src="/images/small.jpg" 
      srcset="/images/small@2x.jpg 2x"
      alt="响应式图片"
      loading="lazy"
      class="responsive-image"
    >
  </picture>
  
  <!-- 艺术指导图片 -->
  <picture>
    <source media="(min-width: 1024px)" srcset="/images/wide.jpg">
    <source media="(min-width: 768px)" srcset="/images/square.jpg">
    <img src="/images/portrait.jpg" alt="艺术指导图片">
  </picture>
</template>

<style lang="scss" scoped>
.responsive-image {
  max-width: 100%;
  height: auto;
  object-fit: cover;
}
</style>
```

**响应式视频**:

```vue
<template>
  <!-- 响应式视频容器 -->
  <div class="video-container">
    <iframe 
      src="https://example.com/video" 
      frameborder="0" 
      allowfullscreen
    ></iframe>
  </div>
</template>

<style lang="scss" scoped>
.video-container {
  position: relative;
  padding-bottom: 56.25%; /* 16:9 宽高比 */
  height: 0;
  overflow: hidden;
  max-width: 100%;
  
  iframe {
    position: absolute;
    top: 0;
    left: 0;
    width: 100%;
    height: 100%;
  }
}
</style>
```

#### 4.7 字体和排版响应式

**流体排版**:

```scss
// 流体排版
.fluid-text {
  font-size: clamp(1rem, 2.5vw, 1.5rem);
  line-height: clamp(1.4, 3vw, 1.8);
}

// 响应式标题
h1 {
  font-size: clamp(1.5rem, 4vw, 2.5rem);
  
  @include respond-to('md') {
    font-size: clamp(1.75rem, 3.5vw, 3rem);
  }
  
  @include respond-to('lg') {
    font-size: clamp(2rem, 3vw, 3.5rem);
  }
}

// 响应式间距
.responsive-spacing {
  padding: clamp(1rem, 3vw, 2rem);
  margin-bottom: clamp(1rem, 3vw, 2rem);
}
```

#### 4.8 表单响应式

**响应式表单布局**:

```vue
<template>
  <!-- 响应式表单 -->
  <form class="responsive-form">
    <div class="form-grid">
      <div class="form-field">
        <label for="firstName">名字</label>
        <input type="text" id="firstName" class="form-input">
      </div>
      
      <div class="form-field">
        <label for="lastName">姓氏</label>
        <input type="text" id="lastName" class="form-input">
      </div>
      
      <div class="form-field form-field--full">
        <label for="email">电子邮件</label>
        <input type="email" id="email" class="form-input">
      </div>
      
      <div class="form-field form-field--full">
        <label for="message">消息</label>
        <textarea id="message" rows="4" class="form-textarea"></textarea>
      </div>
      
      <div class="form-actions form-field--full">
        <button type="submit" class="submit-button">提交</button>
      </div>
    </div>
  </form>
</template>

<style lang="scss" scoped>
.responsive-form {
  width: 100%;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1.5rem;
  
  @include respond-to('md') {
    grid-template-columns: 1fr 1fr;
  }
}

.form-field {
  display: flex;
  flex-direction: column;
  
  &--full {
    grid-column: 1 / -1;
  }
}

.form-input, .form-textarea {
  width: 100%;
  padding: 0.75rem;
  border: 1px solid #ddd;
  border-radius: 0.25rem;
  font-size: 1rem;
  
  @include respond-to('md') {
    padding: 1rem;
    font-size: 1.125rem;
  }
}

.form-actions {
  display: flex;
  justify-content: flex-end;
  
  @include respond-to('md') {
    justify-content: flex-start;
  }
}

.submit-button {
  padding: 0.75rem 1.5rem;
  background-color: $primary-color;
  color: white;
  border: none;
  border-radius: 0.25rem;
  font-size: 1rem;
  cursor: pointer;
  
  @include respond-to('md') {
    padding: 1rem 2rem;
    font-size: 1.125rem;
  }
}
</style>
```

#### 4.9 测试和优化

**多设备测试**:

- 使用浏览器开发者工具模拟不同设备
- 在真实设备上测试关键功能
- 使用云测试服务（如 BrowserStack）进行跨浏览器测试

**性能优化**:

```javascript
// 响应式图片懒加载
const lazyLoadImages = () => {
  const images = document.querySelectorAll('img[data-src]')
  
  const imageObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const img = entry.target
        img.src = img.dataset.src
        img.removeAttribute('data-src')
        observer.unobserve(img)
      }
    })
  })
  
  images.forEach(img => imageObserver.observe(img))
}

// 根据网络条件加载不同质量的资源
const getOptimalResource = () => {
  const connection = navigator.connection || navigator.mozConnection || navigator.webkitConnection
  
  if (connection) {
    if (connection.effectiveType === 'slow-2g' || connection.effectiveType === '2g') {
      return 'low'
    } else if (connection.effectiveType === '3g') {
      return 'medium'
    } else {
      return 'high'
    }
  }
  
  return 'medium' // 默认值
}
```

**浏览器兼容性检查**:

```javascript
// 检查浏览器是否支持特定功能
const checkBrowserSupport = () => {
  const features = {
    intersectionObserver: 'IntersectionObserver' in window,
    resizeObserver: 'ResizeObserver' in window,
    cssGrid: CSS.supports('display', 'grid'),
    cssFlexbox: CSS.supports('display', 'flex'),
    webp: document.createElement('canvas').toDataURL('image/webp').indexOf('data:image/webp') === 0
  }
  
  // 加载必要的 polyfill
  if (!features.intersectionObserver) {
    import('intersection-observer')
  }
  
  if (!features.resizeObserver) {
    import('resize-observer-polyfill')
  }
  
  return features
}
```

### 🎯 性能优化规范

**代码分割**:

- 路由级别的懒加载
- 组件级别的动态导入
- 第三方库按需引入

**缓存策略**:

- HTTP 缓存配置
- 组件缓存使用 `keep-alive`
- 数据缓存使用 Pinia

**图片优化**:

- 使用 WebP 格式
- 响应式图片加载
- 图片懒加载

### 🔍 错误处理规范

**全局错误处理**:

```javascript
// 全局错误处理器
app.config.errorHandler = (err, instance, info) => {
  console.error('全局错误:', err)
  console.error('错误信息:', info)

  // 错误上报
  reportError(err, info)
}
```

**组件错误边界**:

- 使用 `<ErrorBoundary>` 组件
- 异步组件错误处理
- 用户友好的错误提示

### 📋 开发注意事项

**编码前准备**:

- 熟悉项目入口文件 `main.js` 的结构和初始化流程
- 查阅并理解路由配置文件 `router/index.js` 的结构与逻辑
- 了解公共样式文件 `styles/` 中的设计系统
- 掌握工具函数 `utils/` 中的常用方法

**开发流程**:

1. 设计组件结构和 API 接口
2. 创建组件文件并定义基本结构
3. 实现组件逻辑和样式
4. 添加状态管理和数据流
5. 编写错误处理和边界情况
6. 测试组件功能和响应式效果
7. 代码审查和优化

**代码质量**:

- 优先提取和复用公共函数及组件，避免重复造轮子
- 代码应保持简洁、高效、易于维护
- 组件职责单一，功能内聚
- 添加必要的注释和文档
- 遵循 ESLint 代码规范

**项目特性**:

- 项目中已经全局注册了 Element Plus 图标，不需要在组件中导入图标
- 使用 Sass 预处理器，支持嵌套样式和变量
- 支持 TypeScript（可选）
- 集成 ESLint 代码检查工具

### 🚀 部署和构建规范

**构建配置**:

- 使用 Vite 作为构建工具
- 环境变量配置管理
- 生产环境代码压缩和优化
- 静态资源 CDN 配置

**部署流程**:

1. 代码构建：`npm run build`
2. 静态资源部署到 CDN
3. 配置服务器支持 SPA 路由
4. 设置 HTTPS 和缓存策略

** 调用命令行工具 **

注意：“&&”不是此版本中的有效语句分隔符。
