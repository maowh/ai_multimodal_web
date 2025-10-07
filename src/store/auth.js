import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { ElMessage } from 'element-plus'
import { request } from '@/utils/request'

export const useAuthStore = defineStore('auth', () => {
  // 状态
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(JSON.parse(localStorage.getItem('userInfo') || '{}'))
  
  // 计算属性
  const isLoggedIn = computed(() => !!token.value)
  const username = computed(() => userInfo.value?.username || '游客')
  
  // 登录
  const login = async (loginData) => {
    try {
      const res = await request.post('/auth/login', loginData)
      
      // 保存token和用户信息
      token.value = res.data.token
      userInfo.value = res.data.userInfo
      
      // 持久化存储
      localStorage.setItem('token', token.value)
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
      
      ElMessage.success('登录成功')
      return true
    } catch (error) {
      ElMessage.error(error.message || '登录失败')
      return false
    }
  }
  
  // 获取用户信息
  const getUserInfo = async () => {
    if (!token.value) return false
    
    try {
      const res = await request.get('/auth/userinfo')
      userInfo.value = res.data
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
      return true
    } catch (error) {
      // 如果获取用户信息失败，可能是token过期，清除登录状态
      logout()
      return false
    }
  }
  
  // 登出
  const logout = () => {
    token.value = ''
    userInfo.value = {}
    localStorage.removeItem('token')
    localStorage.removeItem('userInfo')
  }
  
  // 更新用户信息
  const updateUserInfo = async (userData) => {
    try {
      const res = await request.put('/auth/userinfo', userData)
      userInfo.value = { ...userInfo.value, ...res.data }
      localStorage.setItem('userInfo', JSON.stringify(userInfo.value))
      ElMessage.success('更新成功')
      return true
    } catch (error) {
      ElMessage.error(error.message || '更新失败')
      return false
    }
  }
  
  // 修改密码
  const changePassword = async (passwordData) => {
    try {
      await request.put('/auth/password', passwordData)
      ElMessage.success('密码修改成功')
      return true
    } catch (error) {
      ElMessage.error(error.message || '密码修改失败')
      return false
    }
  }
  
  return {
    // 状态
    token,
    userInfo,
    
    // 计算属性
    isLoggedIn,
    username,
    
    // 方法
    login,
    getUserInfo,
    logout,
    updateUserInfo,
    changePassword
  }
})