import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Use default Vite dev server settings (localhost:5173)
  // If you need custom host/port, ensure they are permitted.
})
