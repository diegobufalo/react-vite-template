/// <reference types="vitest/config" />
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'node:path'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, './src') },
  },
  test: {
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    // Garante a mesma base URL nos testes (os handlers do MSW dependem dela)
    env: { VITE_API_URL: 'http://localhost:8080/api/v1' },
  },
})
