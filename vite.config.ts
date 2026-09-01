import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'
import svgr from 'vite-plugin-svgr'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export default defineConfig(({ mode }) => {
  const isDev = mode === 'development'

  return {
    plugins: [
      react(),
      svgr({
        svgrOptions: {
          icon: true,
        },
      }),
    ],

    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
      },
    },

    css: {
      preprocessorOptions: {
        scss: {
          // 末尾加分号，sass版本兼容，防止解析报错
          additionalData: `@use "@/styles/variables.scss" as *;`,
        },
      },
    },

    server: {
      port: 3000,
      host: true,
      proxy: {
        '/api': {
          target: 'http://localhost:8080',
          changeOrigin: true,
          rewrite: pathStr => pathStr.replace(/^\/api/, ''),
        },
      },
    },

    build: {
      // H5现代浏览器，es2020，减少polyfill，打包体积更小
      target: 'es2020',
      outDir: 'dist',
      assetsDir: 'assets',
      cssCodeSplit: true,
      // 生产环境关闭sourcemap，dev才开
      sourcemap: isDev,
      // esbuild压缩
      minify: 'esbuild',
      // 调整包大小告警，500kb告警
      chunkSizeWarningLimit: 500,

      rollupOptions: {
        output: {
          // 优化分包，对象+函数双重方案，避免第三方依赖漏分包
          manualChunks(id) {
            if (id.includes('node_modules')) {
              if (['react', 'react-dom', 'react-router-dom'].some(pkg => id.includes(pkg))) {
                return 'vendor-react'
              }
              if (id.includes('antd-mobile')) {
                return 'vendor-antd'
              }
              if (['zustand', 'axios', 'dayjs'].some(pkg => id.includes(pkg))) {
                return 'vendor-utils'
              }
              // 其余第三方统一打入vendor
              return 'vendor'
            }
          },
          // 静态资源文件名，哈希，cdn缓存友好
          chunkFileNames: 'assets/js/[name]-[hash].js',
          entryFileNames: 'assets/js/[name]-[hash].js',
          assetFileNames: 'assets/[ext]/[name]-[hash].[ext]',
        },
      },
    },
  }
})
