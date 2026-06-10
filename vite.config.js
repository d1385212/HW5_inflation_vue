import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: './' // 改用相對路徑，徹底解決 GitHub Pages 的路徑 404 問題
})
