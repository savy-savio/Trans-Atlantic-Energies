import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath, URL } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
  server: {
    proxy: {
      // Forwards /api calls from the dev site to the backend, so CORS is not an issue while testing.
      '/api': {
        target: 'https://trans-atlantic-energies-backend.onrender.com', // or 'http://localhost:5000' if running the backend locally
        changeOrigin: true,
        secure: true,
      },
    },
  },
})