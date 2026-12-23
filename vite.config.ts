import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { fileURLToPath } from 'node:url'

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: /^react\/jsx-dev-runtime$/,
        replacement: fileURLToPath(new URL('./src/jsx-dev-runtime-shim.ts', import.meta.url)),
      },
    ],
  },
  server: { host: true },
})
