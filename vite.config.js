import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  // runner.html ajratilgan iframe'da (origin "null") ochiladi.
  server: { cors: { origin: [/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/, 'null'] } },
  preview: { cors: { origin: '*' } },
  build: { rolldownOptions: { input: { main: 'index.html', runner: 'runner.html' } } },
})
