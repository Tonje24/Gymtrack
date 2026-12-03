import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true
  },
  // Settings for the Vitest test runner
  test: {
    environment: 'jsdom'
  }
})
