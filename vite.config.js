import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
// Repo name = "portfolio"  ->  https://<user>.github.io/portfolio/
export default defineConfig({ plugins: [react()], base: '/portfolio/' })
