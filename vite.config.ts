import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// For a user site (KavyaParmar9.github.io) base stays '/'.
// If you deploy to a project repo instead (e.g. github.com/KavyaParmar9/portfolio), set base to '/portfolio/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
