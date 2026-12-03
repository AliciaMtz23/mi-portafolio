import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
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
