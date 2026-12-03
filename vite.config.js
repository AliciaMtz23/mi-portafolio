import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

const __dirname = dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  // Subdirectorio donde se publica el sitio. En desarrollo y en un dominio
  // propio es la raiz; GitHub Pages lo sirve en /mi-portafolio/, y el flujo
  // de .github/workflows/deploy.yml pasa esa base con VITE_BASE.
  base: process.env.VITE_BASE ?? '/',

  plugins: [react(), tailwindcss()],

  // El sitio tiene dos paginas reales, cada una con su HTML y su propio
  // arranque de React. Sin esto, vite build solo compilaria index.html y
  // sobre-mi.html se quedaria fuera del resultado.
  build: {
    rollupOptions: {
      input: {
        principal: resolve(__dirname, 'index.html'),
        sobremi: resolve(__dirname, 'sobre-mi.html'),
      },
    },
  },

  server: {
    // Puerto fijo: con strictPort vite falla en vez de saltar a otro puerto,
    // asi la URL nunca cambia entre reinicios. El 5173 por defecto lo ocupa
    // otro proyecto de esta maquina.
    port: 3000,
    strictPort: true,
    open: true,
  },
})
