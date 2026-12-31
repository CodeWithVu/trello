import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'
import eslint from 'vite-plugin-eslint'
import svgr from 'vite-plugin-svgr'

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), 'BACKEND_')
  const backendTarget = env.BACKEND_PROXY_TARGET || 'http://localhost:8017'

  return {
    server: {
      port: 5173,
      strictPort: true,
      proxy: {
        '/api': {
          target: backendTarget,
          changeOrigin: true,
          secure: true,
          cookieDomainRewrite: '',
          cookiePathRewrite: '/',
          rewrite: (path) => path.replace(/^\/api/, '')
        },
        '/socket.io': {
          target: backendTarget,
          changeOrigin: true,
          secure: true,
          ws: true
        }
      }
    },
    plugins: [react(), tailwindcss(), eslint(), svgr()],

    resolve: {
      alias: [
        { find: '~', replacement: '/src' }
      ]
    }
  }
})
