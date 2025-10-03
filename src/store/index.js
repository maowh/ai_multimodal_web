import { defineStore, createPinia } from 'pinia'

// 定义一个基础的store示例
export const useAppStore = defineStore('app', {
  state: () => ({
    // 应用标题
    title: import.meta.env.VITE_APP_TITLE || 'AI多模态项目',
    // 加载状态
    isLoading: false,
    // 用户信息示例
    userInfo: null
  }),

  getters: {
    // 获取应用标题
    getTitle: (state) => state.title,
    // 检查是否正在加载
    getIsLoading: (state) => state.isLoading,
    // 获取用户信息
    getUserInfo: (state) => state.userInfo
  },

  actions: {
    // 设置加载状态
    setIsLoading(loading) {
      this.isLoading = loading
    },

    // 设置用户信息
    setUserInfo(userInfo) {
      this.userInfo = userInfo
    },

    // 清除用户信息
    clearUserInfo() {
      this.userInfo = null
    }
  }
})

// 导出store创建函数，方便后续扩展
export function setupStore(app) {
  const pinia = createPinia()
  app.use(pinia)
}