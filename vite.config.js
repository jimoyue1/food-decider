import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/food-decider/',
  plugins: [react(), tailwindcss()],
  server: { host: true, port: 5174 },
  build: { outDir: 'dist', assetsDir: 'assets' },
})
