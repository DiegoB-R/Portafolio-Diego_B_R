import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// base relativa: el sitio funciona igual en DiegoB-R.github.io que en /cualquier-repo/
export default defineConfig({
  plugins: [vue()],
  base: './'
})
