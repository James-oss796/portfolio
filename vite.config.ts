import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  plugins: [react(), tailwindcss(), VitePWA({
    registerType: 'autoUpdate',
    includeAssets: ['favicon.svg', 'og-image.svg', 'James_swe_Resume.pdf', 'icons/*.png'],
    manifest: {
      name: 'JB Portfolio',
      short_name: 'JB Portfolio',
      description: 'James Brian Ndung’u’s backend engineering portfolio.',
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
      // The optional editor and TypeScript runtime load only when the playground is used.
      globIgnores: ['**/typescript-*.js', '**/Playground-*.js'],
    },
  })],
})
