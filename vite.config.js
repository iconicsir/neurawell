import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],

  // ── Vite 8 (rolldown) + lucide-react v1.x compatibility ──────────────
  // rolldown fails to resolve some .mjs icons in lucide-react's ESM barrel.
  // Pre-bundling lucide-react via esbuild (optimizeDeps) converts it to a
  // single, self-contained CJS chunk that rolldown can link without issues.
  optimizeDeps: {
    include: ['lucide-react'],
  },

  build: {
    // Raise the chunk-size warning threshold so the pre-bundled lucide
    // chunk (all icons) doesn't trigger a noisy warning.
    chunkSizeWarningLimit: 600,
  },
})

