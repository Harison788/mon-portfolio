import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // GitHub Pages sert le site sous /mon-portfolio/ ; Vercel le sert à la racine.
  base: process.env.VERCEL ? '/' : '/mon-portfolio/',
})
