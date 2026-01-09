import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [
    react(),
    VitePWA({
      registerType: 'autoUpdate',
      includeAssets: ['favicon.ico', 'apple-touch-icon.png', 'mask-icon.svg'],
      manifest: {
        name: 'Дисконтные карты',
        short_name: 'Карты',
        description: 'Приложение для хранения дисконтных карт',
        theme_color: '#ffffff',
        start_url: '/cards',
        scope: '/',
        display: 'standalone',
        icons: [
          {
            src: 'pwa-128x128.png',
            sizes: '128x128',
            type: 'image/png'
          },
          {
            src: 'pwa-512x512.png',
            sizes: '512x512',
            type: 'image/png',
            purpose: 'any maskable'
          }
        ]
      },
      workbox: {
        globPatterns: ['**/*.{js,css,html,ico,png,svg,webmanifest}'],
        navigateFallback: '/index.html',
        navigateFallbackDenylist: [/^\/_/, /\/[^/?]+\.[^/]+$/],
        runtimeCaching: [
          {
            urlPattern: /\.(?:png|jpg|jpeg|svg|gif|webp|ico)$/i,
            handler: 'CacheFirst',
            options: {
              cacheName: 'images-cache',
              expiration: {
                maxEntries: 50,
                maxAgeSeconds: 60 * 60 * 24 * 365 // 1 год
              }
            }
          },
          {
            urlPattern: /\.(?:js|css)$/i,
            handler: 'StaleWhileRevalidate',
            options: {
              cacheName: 'static-resources-cache'
            }
          },
          {
            urlPattern: ({ request, url }) => {
              // Обрабатываем все навигационные запросы (HTML документы)
              // Исключаем статические файлы и служебные файлы
              const isStaticFile = url.pathname.match(/\.(js|css|png|jpg|jpeg|svg|gif|webp|ico|json|webmanifest|woff|woff2|ttf|eot)$/i)
              const isServiceWorker = url.pathname.match(/(sw|workbox|registerSW)\.js$/i)
              return request.mode === 'navigate' && !isStaticFile && !isServiceWorker
            },
            handler: 'NetworkFirst',
            options: {
              cacheName: 'pages-cache',
              expiration: {
                maxEntries: 100,
                maxAgeSeconds: 60 * 60 * 24 * 7 // 7 дней
              },
              networkTimeoutSeconds: 1,
              cacheableResponse: {
                statuses: [0, 200]
              }
            }
          }
        ]
      }
    })
  ]
})
