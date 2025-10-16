// 导入 Vite 的配置函数
import { defineConfig } from 'vite'
// 导入 Vue 插件，让 Vite 能够处理 Vue 文件
import vue from '@vitejs/plugin-vue'

// 配置 Vite 构建工具
// 这个文件控制着你的项目如何构建和运行
// 如果你是初学者，大多数情况下不需要修改这个文件
// 但了解它的作用会对你有帮助
// 更多配置选项可以参考：https://vitejs.dev/config/
export default defineConfig({
  // 插件配置：添加 Vue 支持
  plugins: [vue()],
  
  // 开发服务器配置
  server: {
    // 开发服务器的端口号，如果你想使用其他端口，可以修改这里
    port: 3000,
    // 是否在启动开发服务器后自动打开浏览器
    open: true
  },
  
  // 构建配置（用于生产环境）
  build: {
    // 构建输出目录，构建后的文件会放在这个文件夹里
    outDir: 'dist',
    // 静态资源目录，图片、CSS等文件会放在这个文件夹里
    assetsDir: 'assets',
    // 是否生成 source map 文件（帮助调试，但会增加文件大小）
    sourcemap: false,
    // Rollup 配置，确保入口文件正确
    rollupOptions: {
      input: '/index.html'
    }
  }
})