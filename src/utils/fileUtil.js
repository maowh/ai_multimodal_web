/**
 * 文件操作工具函数集合
 */

/**
 * 通过动态创建<a>标签，利用其download属性触发文件下载功能
 * @param {string} url - 文件URL
 * @param {string} filename - 下载后保存的文件名
 * @returns {void}
 */
export const downloadFile = (url, filename) => {
  // 创建一个隐藏的<a>元素
  const link = document.createElement('a')
  link.style.display = 'none'
  
  // 设置下载属性
  link.href = url
  link.download = filename
  
  // 将元素添加到DOM中
  document.body.appendChild(link)
  
  // 触发点击事件
  link.click()
  
  // 从DOM中移除元素
  document.body.removeChild(link)
}

/**
 * 将文本内容转换为Blob对象，生成临时URL并触发下载流程
 * @param {string} content - 要下载的文本内容
 * @param {string} filename - 下载后保存的文件名
 * @param {string} [type='text/plain'] - 文件MIME类型，默认为纯文本
 * @returns {void}
 */
export const downloadText = (content, filename, type = 'text/plain') => {
  // 创建Blob对象
  const blob = new Blob([content], { type })
  
  // 创建临时URL
  const url = URL.createObjectURL(blob)
  
  // 使用downloadFile函数触发下载
  downloadFile(url, filename)
  
  // 释放临时URL
  URL.revokeObjectURL(url)
}

/**
 * 使用剪贴板API实现异步复制功能，返回操作成功/失败状态
 * @param {string} text - 要复制的文本内容
 * @returns {Promise<boolean>} - 复制操作是否成功
 */
export const copyToClipboard = async (text) => {
  try {
    // 使用剪贴板API写入文本
    await navigator.clipboard.writeText(text)
    return true
  } catch (err) {
    // 如果剪贴板API不可用，使用传统方法
    try {
      // 创建一个隐藏的textarea元素
      const textarea = document.createElement('textarea')
      textarea.value = text
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      
      // 将元素添加到DOM中
      document.body.appendChild(textarea)
      
      // 选中文本
      textarea.select()
      
      // 执行复制命令
      const successful = document.execCommand('copy')
      
      // 从DOM中移除元素
      document.body.removeChild(textarea)
      
      return successful
    } catch (fallbackErr) {
      console.error('复制到剪贴板失败:', fallbackErr)
      return false
    }
  }
}