import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'og-image.svg', 'James_swe_Resume.pdf', 'icons/*.png'],
    manifest: {
      name: 'James Brian Ndung’u — Backend Software Engineer',
      short_name: 'James Brian',
      description: 'Portfolio of James Brian Ndung’u, backend software engineer in Nakuru, Kenya.',
      theme_color: '#F6F3EC', background_color: '#F6F3EC', display: 'standalone', start_url: '/', scope: '/',
      icons: [
        { src: '/icons/jb-192.png', sizes: '192x192', type: 'image/png' },
        { src: '/icons/jb-512.png', sizes: '512x512', type: 'image/png' },
        { src: '/icons/jb-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
      ],
    },
    workbox: {
      navigateFallback: '/index.html',
      globPatterns: ['**/*.{js,css,html,ico,png,svg,webp,pdf}'],
      // TypeScript is a multi-megabyte, optional editor compiler loaded only on demand.
      globIgnores: ['**/typescript-*.js'],
      runtimeCaching: [{
        urlPattern: /^https:\/\/fonts\.(?:googleapis|gstatic)\.com\/.*/i,
        handler: 'CacheFirst',
        options: { cacheName: 'google-fonts', expiration: { maxEntries: 12, maxAgeSeconds: 31536000 } },
      }],
    },
  })],
})
