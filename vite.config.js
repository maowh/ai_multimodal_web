import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue()],
  // 配置@别名指向src目录
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src')
    }
  },
  // 设置开发服务器端口为3000和API代理
  server: {
    port: 3000,
    proxy: {
      '/api': {
        target: process.env.VITE_API_BASE_URL || 'http://localhost:8080',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api/, '')
      }
    }
  },
  // 构建时将资源按js、css、images分文件夹输出
  build: {
    rollupOptions: {
      output: {
        assetFileNames: (assetInfo) => {
          let extType = assetInfo.name.split('.').pop()
          if (['png', 'jpg', 'jpeg', 'gif', 'svg'].includes(extType)) {
            return `images/[name]-[hash][extname]`
          }
          if (extType === 'css') {
            return `css/[name]-[hash][extname]`
          }
          return `assets/[name]-[hash][extname]`
        },
        chunkFileNames: `js/[name]-[hash].js`,
        entryFileNames: `js/[name]-[hash].js`
      }
    }
  }
})
