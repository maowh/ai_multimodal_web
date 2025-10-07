import { createRouter, createWebHistory } from 'vue-router'

// 导入页面组件
import ChatPage from '@/pages/ChatPage.vue'
import ChatWithInputPage from '@/pages/ChatWithInputPage.vue'
import NotebookPage from '@/pages/NotebookPage.vue'
import AIPaintingPage from '@/pages/AIPaintingPage.vue'
import TestPage from '@/pages/TestPage.vue'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    {
      path: '/',
      redirect: '/chat'
    },
    {
      path: '/chat',
      name: 'chat',
      component: ChatWithInputPage
    },
    {
      path: '/notebook',
      name: 'notebook',
      component: NotebookPage
    },
    {
      path: '/painting',
      name: 'painting',
      component: AIPaintingPage
    },
    {
      path: '/test',
      name: 'test',
      component: TestPage
    }
  ]
})

export default router