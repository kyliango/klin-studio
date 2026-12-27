import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ isPreview, isSsrBuild }) => ({
  plugins: [react()],
  appType: isPreview ? 'mpa' : 'spa',
  build: { copyPublicDir: !isSsrBuild },
}))
