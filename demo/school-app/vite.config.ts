import path from 'node:path'
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { seo } from './seo-plugin'

// Демо сайта школы на дизайне хакатона: GitHub Pages /ski-school/hybrid/ (RU) и /ski-school/hybrid/en/ (EN)
export default defineConfig({
  base: process.env.BASE ?? '/ski-school/hybrid/',
  plugins: [react(), tailwindcss(), seo()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  build: {
    rolldownOptions: {
      input: {
        main: path.resolve(import.meta.dirname, 'index.html'),
        en: path.resolve(import.meta.dirname, 'en/index.html'),
      },
    },
  },
  // FAQ берётся из content/faq.json основного сайта
  server: { fs: { allow: [path.resolve(import.meta.dirname, '../..')] } },
})
