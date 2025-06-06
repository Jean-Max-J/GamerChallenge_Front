import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(),tailwindcss(),],
    server: {
    host: '0.0.0.0', 
    port: 5173,
    strictPort: true, // oblige a utiliser le port 5173 sinon erreur
    watch: {
      usePolling: true, // polling pour activer le hot reload sous docker 
    },
  },

})

