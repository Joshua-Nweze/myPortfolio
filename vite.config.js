import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig({
  plugins: [vue()],
  // Keep the existing VUE_APP_* variables (e.g. VUE_APP_RESUME_LINK) working after the move from Vue CLI.
  envPrefix: ['VITE_', 'VUE_APP_'],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
})
