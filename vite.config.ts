import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// PWA-Einstellungen (vite-plugin-pwa) folgen in Schritt 1b.
export default defineConfig({
  plugins: [react()],
})
