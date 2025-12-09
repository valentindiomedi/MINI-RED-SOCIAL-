// Archivo comentado automáticamente: se agregan comentarios descriptivos SIN modificar el código.

// IMPORTS: dependencias necesarias
import { defineConfig } from 'vite'
// IMPORTS: dependencias necesarias
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: { port: 5173, open: true }
})
