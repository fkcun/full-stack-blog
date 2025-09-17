import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import Components from 'unplugin-react-components/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    Components({
      dirs: ['src/components'], // auto scan
      extensions: ['jsx'],      // name extension that looking for
      deep: true,               // recursively looking into children directories
    }),
  ],
})