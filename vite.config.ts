import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig(({ mode }) => ({
  base: mode === 'production' ? '/sourav-jana-portfolio/' : '/',
  plugins: [react()],
}))
