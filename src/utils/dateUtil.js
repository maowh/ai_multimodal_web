/**
 * 日期工具函数集合
 */

/**
 * 支持将输入值统一转换为Date对象，提取年/月/日/时/分/秒等时间单元并进行补零处理，按照指定模板字符串替换占位符生成格式化日期
 * @param {Date|string|number} date - 日期对象、时间戳或可解析的日期字符串
 * @param {string} [format='YYYY-MM-DD HH:mm:ss'] - 格式化模板，默认为'YYYY-MM-DD HH:mm:ss'
 * @returns {string} - 格式化后的日期字符串
 */
export const formatDate = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  // 将输入值转换为Date对象
  const dateObj = new Date(date)

  // 检查日期是否有效
  if (isNaN(dateObj.getTime())) {
    console.error('无效的日期:', date)
    return ''
  }

  // 提取时间单元
  const year = dateObj.getFullYear()
  const month = dateObj.getMonth() + 1 // 月份从0开始，需要加1
  const day = dateObj.getDate()
  const hours = dateObj.getHours()
  const minutes = dateObj.getMinutes()
  const seconds = dateObj.getSeconds()

  // 补零处理
  const padZero = (num) => (num < 10 ? `0${num}` : num)

  // 格式化各时间单元
  const replacements = {
    YYYY: year,
    YY: String(year).slice(-2),
    MM: padZero(month),
    M: month,
    DD: padZero(day),
    D: day,
    HH: padZero(hours),
    H: hours,
    mm: padZero(minutes),
    m: minutes,
    ss: padZero(seconds),
    s: seconds,
  }

  // 按照模板字符串替换占位符
  let result = format

  // 按照占位符长度从长到短排序，避免短占位符替换长占位符的一部分
  const sortedKeys = Object.keys(replacements).sort((a, b) => b.length - a.length)

  // 替换所有占位符
  sortedKeys.forEach((key) => {
    result = result.replace(new RegExp(key, 'g'), replacements[key])
  })

  return result
}

/**
 * 格式化日期时间 (formatDate的别名，默认格式为'YYYY-MM-DD HH:mm:ss')
 * @param {Date|string|number} date - 日期对象、时间戳或可解析的日期字符串
 * @param {string} [format='YYYY-MM-DD HH:mm:ss'] - 格式化模板，默认为'YYYY-MM-DD HH:mm:ss'
 * @returns {string} - 格式化后的日期时间字符串
 */
export const formatDateTime = (date, format = 'YYYY-MM-DD HH:mm:ss') => {
  return formatDate(date, format)
}

/**
 * 格式化相对时间（如"3分钟前"、"2小时前"等）
 * @param {Date|string|number} date - 日期对象、时间戳或可解析的日期字符串
 * @returns {string} - 相对时间字符串
 */
export const formatTimeAgo = (date) => {
  // 将输入值转换为Date对象
  const dateObj = new Date(date)
  
  // 检查日期是否有效
  if (isNaN(dateObj.getTime())) {
    console.error('无效的日期:', date)
    return ''
  }
  
  // 计算与当前时间的差值（秒）
  const seconds = Math.floor((new Date() - dateObj) / 1000)
  
  // 定义时间间隔
  const intervals = {
    年: 31536000,   // 365 * 24 * 60 * 60
    个月: 2592000,  // 30 * 24 * 60 * 60
    周: 604800,     // 7 * 24 * 60 * 60
    天: 86400,      // 24 * 60 * 60
    小时: 3600,     // 60 * 60
    分钟: 60,       // 60
    秒: 1
  }
  
  // 遍历时间间隔，找到最合适的单位
  for (const [unit, secondsInUnit] of Object.entries(intervals)) {
    const interval = Math.floor(seconds / secondsInUnit)
    if (interval >= 1) {
      return `${interval}${unit}前`
    }
  }
  
  // 如果小于1秒，返回"刚刚"
  return '刚刚'
}
