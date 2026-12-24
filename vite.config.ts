import react from '@vitejs/plugin-react'
import { defineConfig } from 'vitest/config'

export default defineConfig({
  plugins: [react()],
  // Always the same port. The browser saves progress per port, so a different one would look empty.
  server: { port: 5404, strictPort: true },
  test: {
    // jsdom is a pretend browser, so tests can render pages and click buttons.
    environment: 'jsdom',
  },
})
