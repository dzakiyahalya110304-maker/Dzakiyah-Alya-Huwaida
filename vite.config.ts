
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],

  base: '/Dzakiyah-Alya-Huwaida/',

  publicDir: 'public',

  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: false,
  },

  server: {
    host: '0.0.0.0',
    port: 5173,
    open: true,
  },

  preview: {
    host: '0.0.0.0',
    port: 4173,
  },
})
