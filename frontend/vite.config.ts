/// <reference types="vitest/config" />
import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { appleAppSiteAssociation } from './apple-app-site-association'

export default defineConfig(({ mode }) => ({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'fetchhero-apple-associated-domain',
      generateBundle() {
        const { APPLE_TEAM_ID } = loadEnv(mode, process.cwd(), 'APPLE_')
        const association = appleAppSiteAssociation(APPLE_TEAM_ID)
        this.emitFile({
          type: 'asset',
          fileName: '.well-known/apple-app-site-association',
          source: JSON.stringify(association),
        })
      },
    },
  ],
  server: {
    proxy: {
      '/api': {
        target: process.env.VITE_API_URL || 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: './src/test/setup.ts',
    css: true,
    exclude: ['e2e/**', 'node_modules/**'],
  },
}))
