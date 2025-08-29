import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Keep PostCSS/Tailwind configuration in postcss.config.cjs
export default defineConfig({
  plugins: [react()],
})
