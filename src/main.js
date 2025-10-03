import { createApp } from 'vue'
import './assets/common.scss'
import App from './App.vue'

// 导入Element Plus及样式
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'

// 导入Element Plus中文语言包
import zhCn from 'element-plus/dist/locale/zh-cn.mjs'

// 导入Element Plus全局图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 导入Pinia状态管理
import { createPinia } from 'pinia'

// 导入路由
import router from './router'

// 创建Vue应用实例
const app = createApp(App)

// 注册Element Plus全局图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 使用Element Plus（含中文语言包）
app.use(ElementPlus, {
  locale: zhCn
})

// 使用Pinia状态管理
app.use(createPinia())

// 使用路由
app.use(router)

// 挂载应用
app.mount('#app')
