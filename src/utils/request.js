import axios from 'axios'
import { ElLoading, ElMessage, ElMessageBox } from 'element-plus'
import { useAuthStore } from '@/store/auth'

// 创建axios实例
const service = axios.create({
  baseURL: import.meta.env.VITE_APP_BASE_URL,
  timeout: parseInt(import.meta.env.VITE_APP_TIMEOUT) || 15000, // 请求超时时间，从环境变量获取
  headers: {
    'Content-Type': 'application/json',
    'X-Requested-With': 'XMLHttpRequest',
  },
})

// loading实例
let loadingInstance = null
// loading计数器
let loadingCount = 0

// 显示loading
const showLoading = (text = '加载中...') => {
  if (loadingCount === 0) {
    loadingInstance = ElLoading.service({
      lock: true,
      text: text,
      background: 'rgba(0, 0, 0, 0.7)',
    })
  }
  loadingCount++
}

// 隐藏loading
const hideLoading = () => {
  loadingCount--
  if (loadingCount <= 0) {
    loadingCount = 0
    loadingInstance?.close()
  }
}

// 手动关闭loading
export const closeLoading = () => {
  loadingCount = 0
  loadingInstance?.close()
}

// 请求拦截器
service.interceptors.request.use(
  (config) => {
    // 显示loading（可在请求配置中设置showLoading为false来禁用）
    if (config.showLoading !== false) {
      showLoading(config.loadingText)
    }

    // 从Pinia获取token
    const authStore = useAuthStore()
    if (authStore.token) {
      config.headers['Authorization'] = `Bearer ${authStore.token}`
    }

    // 清理GET请求中的空参数
    if (config.method === 'get' && config.params) {
      const newParams = {}
      Object.keys(config.params).forEach((key) => {
        if (
          config.params[key] !== null &&
          config.params[key] !== undefined &&
          config.params[key] !== ''
        ) {
          newParams[key] = config.params[key]
        }
      })
      config.params = newParams
    }

    return config
  },
  (error) => {
    // 请求错误时关闭loading
    hideLoading()
    return Promise.reject(error)
  }
)

// 响应拦截器
service.interceptors.response.use(
  (response) => {
    // 隐藏loading
    hideLoading()

    const res = response.data

    // 根据后端约定的状态码判断请求是否成功
    if (res.code === 200 || res.success === true) {
      return res
    }

    // 处理特定错误码
    handleError(res.code, res.message || '请求失败')
    return Promise.reject(new Error(res.message || '请求失败'))
  },
  (error) => {
    // 隐藏loading
    hideLoading()

    // 处理HTTP错误状态码
    if (error.response) {
      const { status, data } = error.response

      // 处理401未授权（登录过期）
      if (status === 401) {
        const authStore = useAuthStore()
        authStore.logout()

        ElMessageBox.confirm('登录已过期，请重新登录', '提示', {
          confirmButtonText: '重新登录',
          cancelButtonText: '取消',
          type: 'warning',
        })
          .then(() => {
            window.location.href = '/login'
          })
          .catch(() => {})

        return Promise.reject(new Error('登录已过期'))
      }

      // 其他HTTP错误
      const message = data?.message || `请求失败(${status})`
      ElMessage.error(message)
    } else if (error.request) {
      // 请求已发出但没有收到响应
      ElMessage.error('网络请求超时，请检查网络连接')
    } else {
      // 请求配置出错
      ElMessage.error('请求配置错误: ' + error.message)
    }

    return Promise.reject(error)
  }
)

// 错误处理函数
const handleError = (code, message) => {
  // 常见错误自动提示
  switch (code) {
    case 400:
      ElMessage.error(message || '请求参数错误')
      break
    case 403:
      ElMessage.error(message || '没有权限访问')
      break
    case 404:
      ElMessage.error(message || '请求的资源不存在')
      break
    case 500:
      ElMessage.error(message || '服务器内部错误')
      break
    default:
      ElMessage.error(message || '未知错误')
  }
}

// 请求方法封装
export const request = {
  get(url, params, config = {}) {
    return service({
      url,
      method: 'get',
      params,
      ...config,
    })
  },

  post(url, data, config = {}) {
    return service({
      url,
      method: 'post',
      data,
      ...config,
    })
  },

  put(url, data, config = {}) {
    return service({
      url,
      method: 'put',
      data,
      ...config,
    })
  },

  delete(url, params, config = {}) {
    return service({
      url,
      method: 'delete',
      params,
      ...config,
    })
  },

  // 上传文件
  upload(url, file, onUploadProgress, config = {}) {
    const formData = new FormData()
    formData.append('file', file)

    return service({
      url,
      method: 'post',
      data: formData,
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      onUploadProgress,
      ...config,
    })
  },
}

export default service
