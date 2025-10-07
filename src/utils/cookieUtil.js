/**
 * Cookie操作工具函数集合
 * 封装高频使用的Cookie操作，采用ES6+语法实现
 */

/**
 * 设置Cookie
 * @param {string} name - Cookie名称
 * @param {string} value - Cookie值
 * @param {number} [days=7] - 过期天数，默认7天
 * @param {string} [path='/'] - Cookie路径，默认为全站路径
 * @returns {void}
 * @example
 * setCookie('username', 'admin', 30);
 */
export const setCookie = (name, value, days = 7, path = '/') => {
  // 验证必要参数
  if (!name || value === undefined) {
    throw new Error('Cookie名称和值是必需的');
  }

  // 计算过期时间
  const date = new Date();
  date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
  const expires = `expires=${date.toUTCString()}`;
  
  // 对值进行编码处理，确保特殊字符不会影响Cookie的正确性
  const encodedValue = encodeURIComponent(value);
  
  // 以全站路径方式写入Cookie
  document.cookie = `${name}=${encodedValue}; ${expires}; path=${path}`;
};

/**
 * 获取Cookie
 * @param {string} name - 要获取的Cookie名称
 * @returns {string|null} - Cookie值，如果不存在则返回null
 * @example
 * const username = getCookie('username');
 */
export const getCookie = (name) => {
  // 验证参数
  if (!name) {
    throw new Error('Cookie名称是必需的');
  }

  // 分割Cookie字符串，获取所有Cookie信息
  const cookies = document.cookie.split(';');
  
  // 遍历查找目标Cookie
  for (let i = 0; i < cookies.length; i++) {
    const cookie = cookies[i].trim();
    
    // 检查是否以目标名称开头
    if (cookie.startsWith(`${name}=`)) {
      // 提取并解码Cookie值
      const value = cookie.substring(name.length + 1);
      return decodeURIComponent(value);
    }
  }
  
  // 未找到目标Cookie
  return null;
};

/**
 * 删除Cookie
 * @param {string} name - 要删除的Cookie名称
 * @param {string} [path='/'] - Cookie路径，必须与设置时一致
 * @returns {void}
 * @example
 * removeCookie('username');
 */
export const removeCookie = (name, path = '/') => {
  // 验证参数
  if (!name) {
    throw new Error('Cookie名称是必需的');
  }

  // 设置过期时间为过去时间点，使浏览器自动删除Cookie
  document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=${path}`;
};

/**
 * 删除Cookie (deleteCookie别名)
 * @param {string} name - 要删除的Cookie名称
 * @param {string} [path='/'] - Cookie路径，必须与设置时一致
 * @returns {void}
 * @example
 * deleteCookie('username');
 */
export const deleteCookie = removeCookie;