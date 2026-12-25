import { defineConfig } from 'vitest/config'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  base: './',
  plugins: [react(), VitePWA({
    registerType: 'prompt',
    manifest: {
      id: './', name: 'Harvey', short_name: 'Harvey', description: 'Leituras com fontes, revisão e repertório para conversar.', lang: 'pt-BR',
      start_url: './', scope: './', display: 'standalone', orientation: 'portrait', background_color: '#fafaf8', theme_color: '#fafaf8',
      icons: [
        { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
        { src: 'icons/maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    // O cache guarda só o aplicativo. Artigos e Radar ficam no IndexedDB, fora do alcance de limpezas do cache.
    workbox: { globPatterns: ['**/*.{js,css,html,svg,png}', '**/*-latin-{opsz,wght}-*.woff2'], globIgnores: ['content/**', 'radar/**', 'media/**'],
      runtimeCaching: [{ urlPattern: /\/media\/[\w-]+\.webp$/, handler: 'CacheFirst', options: { cacheName: 'fotos' } }], navigateFallback: 'index.html', cleanupOutdatedCaches: true },
  })],
  test: { environment: 'node', include: ['tests/**/*.test.ts'] },
})
