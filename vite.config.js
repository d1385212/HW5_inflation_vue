import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  base: '/HW5_inflation_vue/' // 設定 GitHub Pages 的子路徑
})
