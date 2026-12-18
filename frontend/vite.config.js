import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import dotnetGuide from './dotnet-guide.js'

export default defineConfig({
  plugins: [react(), dotnetGuide()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true
      }
    }
  }
})
