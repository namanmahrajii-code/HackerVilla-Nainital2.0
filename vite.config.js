import { resolve } from 'path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        themes: resolve(__dirname, 'themes.html'),
        sponsors: resolve(__dirname, 'sponsors.html'),
      },
    },
  },
  server: {
    port: 5173,
    host: true,
  },
})
