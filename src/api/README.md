# API请求模块

此目录用于存放项目的API请求相关代码，包括：
- API接口封装
- 请求拦截器和响应拦截器
- API错误处理
- 业务模块API拆分

## 目录结构示例
```
api/
  ├── index.js          # API入口文件，导出所有API模块
  ├── request.js        # Axios实例配置
  ├── user.js           # 用户相关API
  ├── ai.js             # AI服务相关API
  └── ...               # 其他业务模块API
```