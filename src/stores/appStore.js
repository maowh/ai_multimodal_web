import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useLayoutStore = defineStore('layout', () => {
  // 侧边栏是否折叠
  const isSidebarCollapsed = ref(false)

  // 设置侧边栏折叠状态
  const setSidebarCollapsed = (collapsed) => {
    isSidebarCollapsed.value = collapsed
  }

  // 切换侧边栏折叠状态
  const toggleSidebarCollapsed = () => {
    isSidebarCollapsed.value = !isSidebarCollapsed.value
  }

  return {
    isSidebarCollapsed,
    setSidebarCollapsed,
    toggleSidebarCollapsed
  }
})