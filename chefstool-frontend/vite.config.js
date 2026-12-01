import { fileURLToPath, URL } from 'node:url'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.js'],
    include: ['src/**/*.test.{js,jsx}'],
    css: false,
  },
  server: {
    port: 5173,
    // Escucha en la red local para poder abrirla desde la tablet/iPad
    host: true,
    // Vite bloquea nombres de host desconocidos (p. ej. MacBook.local): en local lo permitimos
    allowedHosts: true,
    proxy: {
      '/api': {
        // En desarrollo local apunta al backend de Spring Boot. Si lo estás
        // ejecutando en Docker (que no publica el 8080), arranca con
        // VITE_API_PROXY=http://localhost:8081 y usará el proxy de nginx.
        target: process.env.VITE_API_PROXY ?? 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
})
