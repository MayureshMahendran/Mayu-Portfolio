import { defineConfig } from 'vite'
// Change this line:
import react from '@vitejs/plugin-react' 
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev
export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})
