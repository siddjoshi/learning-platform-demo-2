import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  base: '/wipro-demo-2/',
  resolve: {
    alias: {
      '@': '/src',
    },
  },
})
