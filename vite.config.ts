import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { VitePWA } from 'vite-plugin-pwa'

export default defineConfig({
  // Pfad auf GitHub Pages: lifcz1896.github.io/fretze-gym-app/
  base: '/fretze-gym-app/',
  plugins: [
    react(),
    VitePWA({
      // Neue Versionen werden beim nächsten Öffnen automatisch übernommen.
      registerType: 'autoUpdate',
      injectRegister: 'auto',
      includeAssets: ['icons/apple-touch-icon.png'],
      manifest: {
        name: 'Fretze Gym',
        short_name: 'Fretze Gym',
        lang: 'de-CH',
        start_url: '.',
        scope: '.',
        display: 'standalone',
        orientation: 'portrait',
        background_color: '#ffffff',
        theme_color: '#ffffff',
        icons: [
          { src: 'icons/icon-192.png', sizes: '192x192', type: 'image/png' },
          { src: 'icons/icon-512.png', sizes: '512x512', type: 'image/png' },
          { src: 'icons/icon-maskable-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' },
        ],
      },
      workbox: {
        // Alles vorab cachen, damit die App im Gym ohne Netz läuft.
        // .woff wird ausgelassen: iOS nutzt die .woff2-Dateien.
        globPatterns: ['**/*.{js,css,html,woff2,png,webp,svg,webmanifest}'],
        navigateFallback: 'index.html',
        cleanupOutdatedCaches: true,
      },
    }),
  ],
})
