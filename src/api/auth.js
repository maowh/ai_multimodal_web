import { request } from '@/utils/request'

// 用户登录
export const login = (data) => {
  return request.post('/auth/login', data)
}

// 获取用户信息
export const getUserInfo = () => {
  return request.get('/auth/userinfo')
}

// 更新用户信息
export const updateUserInfo = (data) => {
  return request.put('/auth/userinfo', data)
}

// 修改密码
export const changePassword = (data) => {
  return request.put('/auth/password', data)
}

// 用户注册
export const register = (data) => {
  return request.post('/auth/register', data)
}

// 发送验证码
export const sendVerificationCode = (data) => {
  return request.post('/auth/verification-code', data)
}

// 重置密码
export const resetPassword = (data) => {
  return request.post('/auth/reset-password', data)
}