import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path' // <-- Tambah ini

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: { // <-- Tambah blok resolve ini
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
})