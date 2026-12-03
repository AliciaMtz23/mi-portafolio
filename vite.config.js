import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  // Subdirectorio donde se publica el sitio. En desarrollo y en un dominio
  // propio es la raiz; GitHub Pages lo sirve en /mi-portafolio/, y el flujo
  // de .github/workflows/deploy.yml pasa esa base con VITE_BASE.
  base: process.env.VITE_BASE ?? '/',

  plugins: [react(), tailwindcss()],
  server: {
    // Puerto fijo: con strictPort vite falla en vez de saltar a otro puerto,
    // asi la URL nunca cambia entre reinicios. El 5173 por defecto lo ocupa
    // otro proyecto de esta maquina.
    port: 3000,
    strictPort: true,
    open: true,
  },
})
